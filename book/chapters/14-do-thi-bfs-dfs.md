# Chương 14. Đồ thị, BFS và DFS

Đồ thị là tập các **đỉnh** nối với nhau bằng các **cạnh**. Rất nhiều bài toán không nói chữ "đồ thị" nhưng thực chất là đồ thị: các ô trong một bảng (mỗi ô nối với bốn ô kề), các từ chỉ khác nhau một chữ cái, các trạng thái của một trò chơi. Kỹ năng quan trọng nhất của chương này là **nhìn ra đồ thị ẩn**: đỉnh là gì, hai đỉnh khi nào có cạnh, rồi chọn cách duyệt phù hợp.

Hai cách duyệt nền tảng là **BFS** (theo chiều rộng, lan từng lớp như gợn sóng) và **DFS** (theo chiều sâu, đi đến cùng một nhánh rồi quay lui). Cả hai đều thăm mỗi đỉnh và mỗi cạnh một lần, nên tốn O(V + E).

## Kiến thức nền

- **Biểu diễn đồ thị:** danh sách kề (mỗi đỉnh giữ danh sách hàng xóm) là lựa chọn mặc định. Với lưới, không cần dựng đồ thị: hàng xóm của ô `(r, c)` là bốn ô `(r±1, c)` và `(r, c±1)` còn nằm trong bảng.
- **Tập "đã thăm":** đồ thị có thể có chu trình, nên phải đánh dấu đỉnh đã thăm để không lặp vô hạn. Đánh dấu **lúc đưa vào hàng đợi**, không phải lúc lấy ra, để một đỉnh không bị thêm nhiều lần.
- **BFS và đường đi ngắn nhất:** trên đồ thị không trọng số, BFS thăm các đỉnh theo đúng thứ tự khoảng cách tăng dần. Lần đầu chạm tới đích cũng là lúc có đường ngắn nhất.
- **DFS bằng ngăn xếp:** đệ quy là cách viết tự nhiên, nhưng lưới 200×200 có thể tạo chuỗi gọi sâu 40.000 tầng. Khi đó nên dùng ngăn xếp tường minh.
- **Bảng băm ánh xạ đỉnh cũ sang đỉnh mới:** công cụ chính khi cần sao chép một đồ thị có chu trình.
- Nút đồ thị trong kho là lớp `GraphNode` với `val` và `neighbors` (LeetCode gọi là `Node`).

## Các mẫu tư duy thường gặp

1. **BFS tìm đường ngắn nhất trên đồ thị ẩn:** đỉnh là trạng thái, cạnh là một bước biến đổi. Ví dụ biến đổi từ này sang từ kia mỗi lần một chữ ([127. Word Ladder](#p0127)).
2. **BFS hai đầu:** lan đồng thời từ điểm đầu và điểm cuối, luôn mở rộng phía nhỏ hơn. Số đỉnh phải thăm giảm mạnh khi mỗi đỉnh có nhiều hàng xóm ([127. Word Ladder](#p0127)).
3. **BFS theo tầng rồi lần ngược để liệt kê mọi đường ngắn nhất:** ghi lại cha của mỗi đỉnh trong cùng tầng, sau đó đi ngược từ đích ([126. Word Ladder II](#p0126)).
4. **Loang từ biên (đảo ngược câu hỏi):** thay vì hỏi "vùng nào bị bao vây", hãy tìm mọi ô **chạm được tới biên** rồi lấy phần còn lại ([130. Surrounded Regions](#p0130)).
5. **Sao chép đồ thị bằng bảng ánh xạ:** duyệt đồ thị gốc, mỗi đỉnh tạo một bản sao và ghi vào bảng; gặp lại đỉnh cũ thì dùng bản sao đã có ([133. Clone Graph](#p0133)).
6. **Nhận ra đồ thị ẩn trong bài về cây và danh sách:** cây là đồ thị không chu trình, danh sách liên kết có chu trình là đồ thị mà mỗi đỉnh có đúng một cạnh ra ([141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142)).

```mermaid
flowchart TD
  A{"Bài toán hỏi gì?"} -- "Số bước ít nhất,<br/>đồ thị không trọng số" --> B["BFS từ điểm đầu"]
  B --> B2{"Cả hai đầu đều biết<br/>và mỗi đỉnh nhiều hàng xóm?"}
  B2 -- "Có" --> B3["BFS hai đầu"]
  B2 -- "Không" --> B4["BFS một đầu"]
  A -- "Liệt kê mọi đường ngắn nhất" --> C["BFS theo tầng, ghi cha,<br/>rồi lần ngược từ đích"]
  A -- "Vùng liên thông, loang màu" --> D["DFS hoặc BFS<br/>với tập đã thăm"]
  D --> D2{"Điều kiện dễ kiểm<br/>từ phía ngược lại?"}
  D2 -- "Có" --> D3["Loang từ biên,<br/>lấy phần bù"]
  A -- "Sao chép cấu trúc có chu trình" --> E["Duyệt + bảng<br/>đỉnh cũ → đỉnh mới"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 126 | [Word Ladder II](#p0126) | Khó | Level BFS recording parents, then backtrack from the end word |
| 127 | [Word Ladder](#p0127) | Khó | Bidirectional BFS over one-letter changes |
| 130 | [Surrounded Regions](#p0130) | Trung bình | Flood fill from the border, then flip what was not reached |
| 133 | [Clone Graph](#p0133) | Trung bình | BFS with an original-to-copy hash map |
| 200 | [Number of Islands](#p0200) | Trung bình | Flood fill (iterative DFS) that sinks each island when first found |
| 207 | [Course Schedule](#p0207) | Trung bình | Kahn's topological sort (BFS on in-degrees) |
| 210 | [Course Schedule II](#p0210) | Trung bình | Kahn's topological sort (BFS on in-degrees) |
| 310 | [Minimum Height Trees](#p0310) | Trung bình | Trim leaves layer by layer (topological peeling) to reach the centre |
| 329 | [Longest Increasing Path in a Matrix](#p0329) | Khó | Topological sort by layers on the cell DAG |
| 332 | [Reconstruct Itinerary](#p0332) | Khó | Hierholzer's Eulerian path with sorted adjacency |
| 399 | [Evaluate Division](#p0399) | Trung bình | Weighted union-find (ratio to root) |
| 407 | [Trapping Rain Water II](#p0407) | Khó | Min-heap flood fill from the border inward |
| 417 | [Pacific Atlantic Water Flow](#p0417) | Trung bình | Reverse DFS uphill from each ocean, then intersect |
| 433 | [Minimum Genetic Mutation](#p0433) | Trung bình | Level-by-level BFS over one-letter changes |
| 463 | [Island Perimeter](#p0463) | Dễ | Count land cells and shared edges |
| 488 | [Zuma Game](#p0488) | Khó | BFS over board states with pruned insertions |
| 542 | [01 Matrix](#p0542) | Trung bình | Multi-source BFS starting from every 0 |
| 547 | [Number of Provinces](#p0547) | Trung bình | Union-Find; count successful unions |
| 675 | [Cut Off Trees for Golf Event](#p0675) | Khó | Sort trees by height, then BFS for the shortest walk between consecutive targets |
| 684 | [Redundant Connection](#p0684) | Trung bình | Union-Find: the first edge joining two already connected nodes |
| 685 | [Redundant Connection II](#p0685) | Khó | Two-parent candidates plus union-find cycle check |
| 690 | [Employee Importance](#p0690) | Trung bình | Hash map by id + DFS over subordinates |
| 695 | [Max Area of Island](#p0695) | Trung bình | Flood fill with an explicit stack |
| 721 | [Accounts Merge](#p0721) | Trung bình | Union-find over emails |
| 743 | [Network Delay Time](#p0743) | Trung bình | Dijkstra's shortest paths (dense version) |
| 749 | [Contain Virus](#p0749) | Khó | Repeated flood fill simulation |
| 752 | [Open the Lock](#p0752) | Trung bình | Breadth-first search over lock states |
| 753 | [Cracking the Safe](#p0753) | Khó | Euler circuit on the de Bruijn graph (Hierholzer) |
| 773 | [Sliding Puzzle](#p0773) | Khó | BFS over board states |
| 778 | [Swim in Rising Water](#p0778) | Khó | Union-find, flooding cells in order of elevation |
| 785 | [Is Graph Bipartite?](#p0785) | Trung bình | BFS two-colouring |
| 787 | [Cheapest Flights Within K Stops](#p0787) | Trung bình | Bellman-Ford limited to k + 1 rounds |
| 797 | [All Paths From Source to Target](#p0797) | Trung bình | Backtracking DFS on a DAG |
| 802 | [Find Eventual Safe States](#p0802) | Trung bình | Reverse-graph topological peeling (Kahn's algorithm) |
| 803 | [Bricks Falling When Hit](#p0803) | Khó | Reverse the hits and union-find with a roof node |
| 815 | [Bus Routes](#p0815) | Khó | Level BFS where one level is one bus ride; each route expanded once |
| 827 | [Making A Large Island](#p0827) | Khó | Label islands with their sizes, then try each water cell with its distinct neighbours |
| 834 | [Sum of Distances in Tree](#p0834) | Khó | Re-rooting DP with subtree sizes |
| 839 | [Similar String Groups](#p0839) | Khó | Union-find over all similar pairs |
| 841 | [Keys and Rooms](#p0841) | Trung bình | Graph reachability with an iterative DFS |
| 843 | [Guess the Word](#p0843) | Khó | Minimax guess, then keep only words consistent with the reply |
| 847 | [Shortest Path Visiting All Nodes](#p0847) | Khó | Multi-source BFS over (node, visited bitmask) states |
| 851 | [Loud and Rich](#p0851) | Trung bình | Topological order (Kahn) from richest down, propagating the quietest candidate |
| 854 | [K-Similar Strings](#p0854) | Khó | BFS over strings, only swapping to fix the first wrong position |
| 864 | [Shortest Path to Get All Keys](#p0864) | Khó | BFS over (cell, collected-keys bitmask) states |
| 882 | [Reachable Nodes In Subdivided Graph](#p0882) | Khó | Dijkstra, then count partial walks along each edge |
| 886 | [Possible Bipartition](#p0886) | Trung bình | BFS two-coloring of the dislike graph |
| 909 | [Snakes and Ladders](#p0909) | Trung bình | BFS over squares with boustrophedon index mapping |
| 924 | [Minimize Malware Spread](#p0924) | Khó | Union-find components, count infected per component |
| 928 | [Minimize Malware Spread II](#p0928) | Khó | Union-find on clean nodes, count infected neighbours per component |
| 934 | [Shortest Bridge](#p0934) | Trung bình | DFS to mark one island, then multi-source BFS |
| 947 | [Most Stones Removed with Same Row or Column](#p0947) | Trung bình | Union-find on rows and columns |
| 952 | [Largest Component Size by Common Factor](#p0952) | Khó | Union-find through prime factors |
| 959 | [Regions Cut By Slashes](#p0959) | Trung bình | Union-find over four triangles per cell |
| 990 | [Satisfiability of Equality Equations](#p0990) | Trung bình | Union-find: merge on ==, then check every != |
| 994 | [Rotting Oranges](#p0994) | Trung bình | Multi-source BFS, one level per minute |
| 1020 | [Number of Enclaves](#p1020) | Trung bình | Flood fill from the border, count the land left unvisited |
| 1034 | [Coloring A Border](#p1034) | Trung bình | Flood fill, collect border cells, paint afterwards |
| 1036 | [Escape a Large Maze](#p1036) | Khó | BFS capped by the largest area the blocks can enclose, from both ends |
| 1042 | [Flower Planting With No Adjacent](#p1042) | Trung bình | Greedy graph coloring |
| 1061 | [Lexicographically Smallest Equivalent String](#p1061) | Trung bình | Union-find on 26 letters, rooted at the smallest letter |
| 1091 | [Shortest Path in Binary Matrix](#p1091) | Trung bình | BFS over the 8-connected grid |
| 1129 | [Shortest Path with Alternating Colors](#p1129) | Trung bình | BFS over (node, color of last edge) states |
| 1162 | [As Far from Land as Possible](#p1162) | Trung bình | Multi-source BFS from all land cells |
| 1192 | [Critical Connections in a Network](#p1192) | Khó | Tarjan's bridge finding (discovery time and low-link, iterative DFS) |
| 1202 | [Smallest String With Swaps](#p1202) | Trung bình | Union-find components, then sort each component's letters |
| 1203 | [Sort Items by Groups Respecting Dependencies](#p1203) | Khó | Two-level topological sort (groups, then items) |
| 1210 | [Minimum Moves to Reach Target with Rotations](#p1210) | Khó | BFS over (row, col, orientation) states |
| 1254 | [Number of Closed Islands](#p1254) | Trung bình | Flood fill: sink border islands, then count the rest |
| 1263 | [Minimum Moves to Move a Box to Their Target Location](#p1263) | Khó | 0-1 BFS over (box, player) states |
| 1267 | [Count Servers that Communicate](#p1267) | Trung bình | Row and column counts, two passes |
| 1284 | [Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](#p1284) | Khó | BFS over bitmask states |
| 1293 | [Shortest Path in a Grid with Obstacles Elimination](#p1293) | Khó | BFS over (cell, eliminations left) |
| 1298 | [Maximum Candies You Can Get from Boxes](#p1298) | Khó | BFS that opens a box once it is both held and unlockable |
| 1306 | [Jump Game III](#p1306) | Trung bình | BFS over indexes with a visited array |
| 1311 | [Get Watched Videos by Your Friends](#p1311) | Trung bình | Level-by-level BFS, then count and sort by (frequency, name) |
| 1319 | [Number of Operations to Make Network Connected](#p1319) | Trung bình | Union-Find component count |
| 1334 | [Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334) | Trung bình | Floyd–Warshall all-pairs shortest paths |
| 1345 | [Jump Game IV](#p1345) | Khó | BFS, clearing each value group after its first use |
| 1361 | [Validate Binary Tree Nodes](#p1361) | Trung bình | In-degree check for a unique root, then BFS to confirm all nodes are reached |
| 1368 | [Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) | Khó | 0-1 BFS (deque shortest path with edge weights 0 and 1) |
| 1376 | [Time Needed to Inform All Employees](#p1376) | Trung bình | DFS over the management tree |
| 1377 | [Frog Position After T Seconds](#p1377) | Khó | BFS with path probabilities |
| 1391 | [Check if There is a Valid Path in a Grid](#p1391) | Trung bình | DFS with two-way connection check |
| 1443 | [Minimum Time to Collect All Apples in a Tree](#p1443) | Trung bình | Count edges above subtrees that contain an apple |
| 1462 | [Course Schedule IV](#p1462) | Trung bình | Topological order with propagated reachability |
| 1466 | [Reorder Routes to Make All Paths Lead to the City Zero](#p1466) | Trung bình | BFS from city 0 counting edges that point away |
| 1489 | [Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489) | Khó | Kruskal rerun per edge with that edge removed, then forced |
| 1514 | [Path with Maximum Probability](#p1514) | Trung bình | Dijkstra with a max-heap on the product of probabilities |
| 1519 | [Number of Nodes in the Sub-Tree With the Same Label](#p1519) | Trung bình | Iterative DFS: label counter before entering vs after leaving a node |
| 1559 | [Detect Cycles in 2D Grid](#p1559) | Trung bình | Union-find over same-letter neighbours; an edge inside one set closes a cycle |
| 1568 | [Minimum Number of Days to Disconnect Island](#p1568) | Khó | Answer is at most 2; Tarjan articulation points |
| 1579 | [Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579) | Khó | Two union-finds, shared edges first |
| 1584 | [Min Cost to Connect All Points](#p1584) | Trung bình | Dense Prim's MST in O(n^2) without a heap |
| 1591 | [Strange Printer II](#p1591) | Khó | Bounding boxes and topological sort |
| 1615 | [Maximal Network Rank](#p1615) | Trung bình | Degrees plus adjacency matrix, try every pair |
| 1617 | [Count Subtrees With Max Distance Between Cities](#p1617) | Khó | Enumerate bitmask subsets, edge count for connectivity, Floyd-Warshall distances |
| 1627 | [Graph Connectivity With Threshold](#p1627) | Khó | Union-find over multiples (sieve style) |
| 1631 | [Path With Minimum Effort](#p1631) | Trung bình | Dijkstra with max-edge path cost |
| 1632 | [Rank Transform of a Matrix](#p1632) | Khó | Sort by value, union-find rows and columns per value |
| 1654 | [Minimum Jumps to Reach Home](#p1654) | Trung bình | BFS over (position, last move was backward) with a bounded range |
| 1697 | [Checking Existence of Edge Length Limited Paths](#p1697) | Khó | Offline queries sorted by limit with union-find |
| 1719 | [Number Of Ways To Reconstruct A Tree](#p1719) | Khó | Degree ordering: each node's parent is its related node of smallest degree at least its own |
| 1722 | [Minimize Hamming Distance After Swap Operations](#p1722) | Trung bình | Union-Find components, then match value counts inside each component |
| 1728 | [Cat and Mouse II](#p1728) | Khó | Retrograde BFS over game states (topological-sort minimax) |
| 1733 | [Minimum Number of People to Teach](#p1733) | Trung bình | Collect users in broken friendships, teach their most common language |
| 1761 | [Minimum Degree of a Connected Trio in a Graph](#p1761) | Khó | Degree counts plus a common-neighbour check per edge |
| 1765 | [Map of Highest Peak](#p1765) | Trung bình | Multi-source BFS from all water cells |
| 1782 | [Count Pairs Of Nodes](#p1782) | Khó | Two pointers on sorted degrees, then correct connected pairs |
| 1786 | [Number of Restricted Paths From First to Last Node](#p1786) | Trung bình | Dijkstra from the last node, then DP in order of distance |
| 1857 | [Largest Color Value in a Directed Graph](#p1857) | Khó | Topological sort with per-color DP |
| 1905 | [Count Sub Islands](#p1905) | Trung bình | Flood fill each island of grid2 and check it against grid1 |
| 1926 | [Nearest Exit from Entrance in Maze](#p1926) | Trung bình | BFS from the entrance, stop at the first border cell |
| 1970 | [Last Day Where You Can Still Cross](#p1970) | Khó | Reverse time + Union-Find with virtual top and bottom nodes |
| 1971 | [Find if Path Exists in Graph](#p1971) | Dễ | Union-Find connectivity |
| 1976 | [Number of Ways to Arrive at Destination](#p1976) | Trung bình | Dijkstra that also counts shortest paths per node |
| 1992 | [Find All Groups of Farmland](#p1992) | Trung bình | Detect rectangle top-left corners, then extend |
| 2039 | [The Time When the Network Becomes Idle](#p2039) | Trung bình | BFS distances, then a formula for the last resend |
| 2045 | [Second Minimum Time to Reach Destination](#p2045) | Khó | BFS keeping the two smallest distinct edge counts per node |
| 2049 | [Count Nodes With the Highest Score](#p2049) | Trung bình | Subtree sizes, product of the remaining parts |
| 2050 | [Parallel Courses III](#p2050) | Khó | Kahn topological order with longest-path DP |
| 2059 | [Minimum Operations to Convert Number](#p2059) | Trung bình | BFS over the values 0..1000 |
| 2076 | [Process Restricted Friend Requests](#p2076) | Khó | Union-find, check every restriction before each merge |
| 2092 | [Find All People With Secret](#p2092) | Khó | Union-find per time group, resetting people who did not learn it |
| 2097 | [Valid Arrangement of Pairs](#p2097) | Khó | Eulerian path (Hierholzer's algorithm) |
| 2101 | [Detonate the Maximum Bombs](#p2101) | Trung bình | Directed reach graph, DFS from every bomb |
| 2115 | [Find All Possible Recipes from Given Supplies](#p2115) | Trung bình | Topological sort (Kahn's algorithm) from the supplies |
| 2127 | [Maximum Employees to Be Invited to a Meeting](#p2127) | Khó | Functional graph: topological peel, largest cycle vs. 2-cycles with longest tails |
| 2146 | [K Highest Ranked Items Within a Price Range](#p2146) | Trung bình | Level-by-level BFS, sort each level by (price, row, column) |
| 2192 | [All Ancestors of a Node in a Directed Acyclic Graph](#p2192) | Trung bình | DFS from every node in increasing order |
| 2203 | [Minimum Weighted Subgraph With the Required Paths](#p2203) | Khó | Three Dijkstra runs (one on the reversed graph), meet at a node |
| 2242 | [Maximum Score of a Node Sequence](#p2242) | Khó | Enumerate the middle edge; keep the top 3 neighbours of each node |
| 2258 | [Escape the Spreading Fire](#p2258) | Khó | Two BFS passes (fire, person) and the slack at the safehouse |
| 2290 | [Minimum Obstacle Removal to Reach Corner](#p2290) | Khó | 0-1 BFS with a deque on a grid |
| 2316 | [Count Unreachable Pairs of Nodes in an Undirected Graph](#p2316) | Trung bình | Union-Find component sizes |
| 2322 | [Minimum Score After Removals on a Tree](#p2322) | Khó | Subtree XOR with DFS entry/exit times |
| 2359 | [Find Closest Node to Given Two Nodes](#p2359) | Trung bình | Walk both functional-graph paths, minimise the larger distance |
| 2360 | [Longest Cycle in a Graph](#p2360) | Khó | Walk each functional-graph path once with global timestamps |
| 2368 | [Reachable Nodes With Restrictions](#p2368) | Trung bình | BFS from node 0 with restricted nodes pre-marked as visited |
| 2374 | [Node With Highest Edge Score](#p2374) | Trung bình | Accumulate scores in an array, then argmax with ties to the smaller index |
| 2392 | [Build a Matrix With Conditions](#p2392) | Khó | Two independent topological sorts (rows and columns) |
| 2421 | [Number of Good Paths](#p2421) | Khó | Union-Find adding nodes in increasing value order |
| 2440 | [Create Components With Same Value](#p2440) | Khó | Divisor enumeration + subtree sums |
| 2467 | [Most Profitable Path in a Tree](#p2467) | Trung bình | BFS for parents and depths, Bob's arrival times on his path, then root-to-leaf sums |
| 2477 | [Minimum Fuel Cost to Report to the Capital](#p2477) | Trung bình | Subtree sizes by DFS; each edge costs ceil(size / seats) |
| 2492 | [Minimum Score of a Path Between Two Cities](#p2492) | Trung bình | Union-Find, then minimum edge in city 1's component |
| 2493 | [Divide Nodes Into the Maximum Number of Groups](#p2493) | Khó | BFS from every node, best depth per component |
| 2503 | [Maximum Number of Points From Grid Queries](#p2503) | Khó | Offline sorted queries + min-heap flood fill |
| 2508 | [Add Edges to Make Degrees of All Nodes Even](#p2508) | Khó | Case analysis on the number of odd-degree nodes |
| 2577 | [Minimum Time to Visit a Cell In a Grid](#p2577) | Khó | Dijkstra with parity-adjusted waiting |
| 2596 | [Check Knight Tour Configuration](#p2596) | Trung bình | Position table + check each consecutive move |
| 2603 | [Collect Coins in a Tree](#p2603) | Khó | Prune coinless leaves, then trim two leaf layers |
| 2608 | [Shortest Cycle in a Graph](#p2608) | Khó | BFS from every vertex; a non-tree edge closes a cycle |
| 2612 | [Minimum Reverse Operations](#p2612) | Khó | BFS with next-unvisited pointers per parity |
| 2617 | [Minimum Number of Visited Cells in a Grid](#p2617) | Khó | BFS with per-row and per-column union-find to skip reached cells |
| 2642 | [Design Graph With Shortest Path Calculator](#p2642) | Khó | Adjacency list with Dijkstra per query |
| 2646 | [Minimize the Total Price of the Trips](#p2646) | Khó | Count node usage along trip paths, then tree DP with halve/keep states |
| 2658 | [Maximum Number of Fish in a Grid](#p2658) | Trung bình | Flood fill (iterative DFS) summing each water component |
| 2662 | [Minimum Cost of a Path With Special Roads](#p2662) | Trung bình | Dense Dijkstra over the start and the road endpoints |
| 2685 | [Count the Number of Complete Components](#p2685) | Trung bình | Union-Find, compare edge count with v(v-1)/2 |
| 2699 | [Modify Graph Edge Weights](#p2699) | Khó | Two Dijkstra passes, raising free edges on the fly |
| 2713 | [Maximum Strictly Increasing Cells in a Matrix](#p2713) | Khó | Sort values, process equal-value groups with best-per-row and best-per-column |
| 2791 | [Count Paths That Can Form a Palindrome in a Tree](#p2791) | Khó | Root-to-node parity bitmasks counted in a hash map |
| 2846 | [Minimum Edge Weight Equilibrium Queries in a Tree](#p2846) | Khó | LCA with binary lifting and prefix weight counts |
| 2858 | [Minimum Edge Reversals So Every Node Is Reachable](#p2858) | Khó | Rerooting DP on a tree with 0/1 edge costs |
| 2867 | [Count Valid Paths in a Tree](#p2867) | Khó | Sieve + union-find of non-prime components, count around each prime |
| 2872 | [Maximum Number of K-Divisible Components](#p2872) | Khó | Post-order subtree sums modulo k, cut when divisible |
| 2876 | [Count Visited Nodes in a Directed Graph](#p2876) | Khó | Kahn peeling to find cycles, then DP back along the order |
| 2920 | [Maximum Points After Collecting Coins From All Nodes](#p2920) | Khó | Tree DP over (node, halvings so far), capped at 14 |
| 2924 | [Find Champion II](#p2924) | Trung bình | Count nodes with in-degree zero |
| 2925 | [Maximum Score After Applying Operations on a Tree](#p2925) | Trung bình | Tree DP on the cheapest value to leave behind |
| 2948 | [Make Lexicographically Smallest Array by Swapping Elements](#p2948) | Trung bình | Sort values and group neighbours within the limit, then refill each group's positions |
| 2959 | [Number of Possible Sets of Closing Branches](#p2959) | Khó | Enumerate subsets with bitmask, Floyd-Warshall on each |
| 2973 | [Find Number of Coins to Place in Tree Nodes](#p2973) | Khó | Post-order DFS keeping 3 largest and 2 smallest values |
| 2976 | [Minimum Cost to Convert String I](#p2976) | Trung bình | Floyd-Warshall on the 26 letters |
| 2977 | [Minimum Cost to Convert String II](#p2977) | Khó | Trie ids + Floyd-Warshall + prefix DP |
| 3015 | [Count the Number of Houses at a Certain Distance I](#p3015) | Trung bình | Shortest distance by enumerating pairs |
| 3017 | [Count the Number of Houses at a Certain Distance II](#p3017) | Khó | Distance intervals per source on a cycle with tails, difference array |
| 3067 | [Count Pairs of Connectable Servers in a Weighted Tree Network](#p3067) | Trung bình | DFS from every node, counting per branch |
| 3112 | [Minimum Time to Visit Disappearing Nodes](#p3112) | Trung bình | Dijkstra that skips arrivals at or after a node's deadline |
| 3123 | [Find Edges in Shortest Paths](#p3123) | Khó | Dijkstra from both ends |
| 3203 | [Find Minimum Diameter After Merging Two Trees](#p3203) | Khó | Tree diameter by double BFS, join the centres |
| 3241 | [Time Taken to Mark All Nodes](#p3241) | Khó | Rerooting DP with the two best child paths |
| 3243 | [Shortest Distance After Road Addition Queries I](#p3243) | Trung bình | BFS after every added road |
| 3244 | [Shortest Distance After Road Addition Queries II](#p3244) | Khó | Next-pointer chain; each new road deletes the cities it skips |
| 3249 | [Count the Number of Good Nodes](#p3249) | Trung bình | Post-order subtree sizes, compare children's sizes |
| 3283 | [Maximum Number of Moves to Kill All Pawns](#p3283) | Khó | BFS distances plus minimax bitmask DP |
| 3286 | [Find a Safe Walk Through a Grid](#p3286) | Trung bình | 0-1 BFS |
| 3310 | [Remove Methods From Project](#p3310) | Trung bình | DFS for the reachable set, then check incoming edges |
| 3311 | [Construct 2D Grid Matching Graph Layout](#p3311) | Khó | Corner by minimum degree, build the first row, then peel rows |
| 3319 | [K-th Largest Perfect Subtree Size in Binary Tree](#p3319) | Trung bình | Post-order DFS returning perfect height |
| 3331 | [Find Subtree Sizes After Changes](#p3331) | Trung bình | DFS with a per-letter ancestor stack |
| 3341 | [Find Minimum Time to Reach Last Room I](#p3341) | Trung bình | Dijkstra on a grid with waiting |
| 3342 | [Find Minimum Time to Reach Last Room II](#p3342) | Trung bình | Dijkstra with parity-based step cost |
| 3367 | [Maximize Sum of Weights after Edge Removals](#p3367) | Khó | Tree DP keeping the best k or k-1 child-edge gains |
| 3372 | [Maximize the Number of Target Nodes After Connecting Trees I](#p3372) | Trung bình | BFS from every node, best helper node in the second tree |
| 3373 | [Maximize the Number of Target Nodes After Connecting Trees II](#p3373) | Khó | Two-coloring of both trees by depth parity |
| 3377 | [Digit Operations to Make Two Integers Equal](#p3377) | Trung bình | Dijkstra over non-prime numbers with node-weighted costs |
| 3387 | [Maximize Amount After Two Days of Conversions](#p3387) | Trung bình | DFS conversion rates per day, combine through a shared currency |
| 3419 | [Minimize the Maximum Edge Weight of Graph](#p3419) | Trung bình | Binary search on the answer + BFS on reversed edges |
| 3435 | [Frequencies of Shortest Supersequences](#p3435) | Khó | Bitmask DP for largest acyclic letter sets |
| 3493 | [Properties Graph](#p3493) | Trung bình | Distinct-value sets + union-find |
| 3528 | [Unit Conversion I](#p3528) | Trung bình | BFS from unit 0 multiplying factors along tree edges |
| 3552 | [Grid Teleportation Traversal](#p3552) | Trung bình | 0-1 BFS with one-time portals |
| 3568 | [Minimum Moves to Clean the Classroom](#p3568) | Trung bình | BFS over (cell, litter mask) keeping the best energy |
| 3594 | [Minimum Time to Transport All Individuals](#p3594) | Khó | Dijkstra over (bitmask, stage, boat side) states |
| 3600 | [Maximize Spanning Tree Stability with Upgrades](#p3600) | Khó | Binary search on the answer with a greedy union-find check |

---

## <a id="p0126"></a>126. Word Ladder II

**Độ khó:** Khó · **Tag:** Hash Table, String, Backtracking, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/word-ladder-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0126-word-ladder-ii/)

### Bài toán hỏi gì

Hai từ là "kề nhau" nếu khác nhau đúng một chữ cái. Đi từ từ bắt đầu, mỗi bước sang một từ kề có trong từ điển, hãy liệt kê **tất cả** các chuỗi biến đổi **ngắn nhất** đến từ đích (thứ tự tùy ý). Nếu không đến được thì trả về danh sách rỗng.

### Cách nghĩ

- **Mô hình hóa:** mỗi từ là một đỉnh, hai từ kề nhau có một cạnh. Đường ngắn nhất trên đồ thị **không trọng số** là việc của **BFS**.
- **Ngây thơ 1:** DFS/quay lui liệt kê mọi đường rồi lọc đường ngắn nhất. Số đường có thể bùng nổ theo cấp số mũ, rất nhiều đường dài vô ích.
- **Ngây thơ 2:** BFS nhưng đưa **cả đường đi** vào hàng đợi. Đúng, nhưng mỗi phần tử hàng đợi mang một bản sao đường đi, tốn bộ nhớ khủng khiếp và vẫn khám phá nhiều nhánh cụt.
- **Câu hỏi then chốt:** để tái tạo mọi đường ngắn nhất, ta cần nhớ gì? Chỉ cần với mỗi từ, biết **mọi từ ở tầng trước** dẫn được đến nó (danh sách cha). Đồ thị cha đó là một DAG chứa chính xác mọi đường ngắn nhất.
- **Chi tiết tinh tế:** một từ có thể có nhiều cha cùng tầng. Vì thế chỉ xóa các từ khỏi tập "chưa thăm" **sau khi xử lý xong cả tầng**, không xóa ngay khi gặp lần đầu như BFS thường.
- **Quay lui từ đích về nguồn:** mọi cha nằm đúng một tầng gần nguồn hơn, nên đi ngược từ đích theo danh sách cha **không bao giờ gặp ngõ cụt**; mỗi lần chạm từ bắt đầu là một đáp án. Đi xuôi từ nguồn thì có thể lạc vào các nhánh không dẫn tới đích.
- **Sinh hàng xóm:** thay từng vị trí bằng 26 chữ cái rồi tra tập băm, O(26·L) mỗi từ, thay vì so với cả từ điển.

### Kiến thức cần có trước

- BFS theo tầng trên đồ thị không trọng số ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) cho ý tưởng duyệt theo tầng).
- Bài một đáp án: chỉ cần độ dài ngắn nhất ([127. Word Ladder](#p0127)).
- Quay lui sinh mọi đường đi ([46. Permutations](09-quay-lui.md#p0046), [79. Word Search](09-quay-lui.md#p0079)).
- Tập băm để tra cứu O(1).

### Ý tưởng và sơ đồ

Với `hit → cog`, từ điển `[hot, dot, dog, lot, log, cog]`, BFS theo tầng và ghi cha:

```mermaid
flowchart LR
    H["hit<br/>tầng 0"] --> HO["hot<br/>tầng 1"]
    HO --> DO["dot<br/>tầng 2"]
    HO --> LO["lot<br/>tầng 2"]
    DO --> DG["dog<br/>tầng 3"]
    LO --> LG["log<br/>tầng 3"]
    DG --> C["cog<br/>tầng 4<br/>cha: dog, log"]
    LG --> C
```

`cog` có **hai cha** ở tầng 3. Quay lui từ `cog`:

```mermaid
flowchart TD
    C["cog"] --> DG["dog"]
    C --> LG["log"]
    DG --> DO["dot"] --> HO1["hot"] --> H1(["hit: đáp án 1"])
    LG --> LO["lot"] --> HO2["hot"] --> H2(["hit: đáp án 2"])
```

Đảo ngược mỗi đường tìm được: `[hit, hot, dot, dog, cog]` và `[hit, hot, lot, log, cog]`.

### Các bước giải

1. Nếu từ đích không có trong từ điển, trả về `[]`. Tạo tập `unseen` từ từ điển và bỏ từ bắt đầu ra.
2. BFS theo tầng, bắt đầu với `[beginWord]`. Ở mỗi tầng:
   - với mỗi từ và mỗi biến đổi một chữ cái nằm trong `unseen`, thêm từ hiện tại vào danh sách cha của biến đổi đó;
   - sau khi xong tầng, xóa mọi từ mới khỏi `unseen` và lấy chúng làm tầng kế.
3. Dừng sau tầng chứa từ đích (hoặc khi tầng rỗng: trả về `[]`).
4. Quay lui từ đích theo danh sách cha; khi chạm từ bắt đầu, đảo ngược đường hiện tại và thêm vào kết quả.

### Độ phức tạp

- **Thời gian:** O(N·L·26) cho BFS (N từ, độ dài L), cộng kích thước đầu ra cho bước quay lui.
- **Bộ nhớ:** O(N·L) cho các tập và danh sách cha, cộng kích thước đầu ra.

### Sau bài này bạn nên biết

- Mẫu **"BFS ghi cha + quay lui"** để liệt kê mọi đường ngắn nhất; dùng được cho mọi đồ thị không trọng số.
- Khi cần **nhiều cha**, hãy đánh dấu đã thăm theo **tầng**, không theo từng đỉnh.
- Quay lui từ đích về nguồn trên DAG cha giúp tránh nhánh cụt.
- Đừng lưu cả đường đi trong hàng đợi BFS trừ khi đồ thị rất nhỏ.
- Có thể tăng tốc thêm bằng BFS hai chiều, nhưng phải cẩn thận giữ đúng chiều của quan hệ cha-con.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): phiên bản chỉ hỏi độ dài, giải gọn bằng BFS hai chiều.
- [433. Minimum Genetic Mutation](#p0433): cùng mô hình biến đổi từng ký tự với bảng chữ cái 4 ký tự.
- [752. Open the Lock](#p0752): BFS trên không gian trạng thái được sinh ngầm, có các trạng thái bị cấm.

### Bài liên quan (cùng tag)

- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [1096. Brace Expansion II](09-quay-lui.md#p1096) (Backtracking, Breadth-First Search, Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)

---

## <a id="p0127"></a>127. Word Ladder

**Độ khó:** Khó · **Tag:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/word-ladder/) · [Lời giải 4 ngôn ngữ](../../hard/0127-word-ladder/)

### Bài toán hỏi gì

Hai từ là "kề nhau" nếu khác nhau đúng một chữ cái. Chỉ đi qua các từ trong từ điển, tìm số từ (tính cả hai đầu) của chuỗi biến đổi ngắn nhất từ từ bắt đầu đến từ đích; trả về 0 nếu không có chuỗi nào.

### Cách nghĩ

- **Mô hình hóa:** từ là đỉnh, cặp từ kề nhau là cạnh, mọi cạnh "dài" như nhau. Đường ngắn nhất trên đồ thị không trọng số → **BFS**.
- **Xây đồ thị trước?** So mọi cặp từ tốn O(N²·L), quá chậm với N lớn. Thay vào đó **sinh hàng xóm ngầm**: với một từ, thay từng vị trí bằng 26 chữ cái và tra tập băm. Chi phí O(26·L) mỗi từ, không phụ thuộc N.
- **BFS một chiều** đã đủ đúng. Nhưng số đỉnh ở mỗi tầng có thể tăng rất nhanh. Nếu mỗi đỉnh có khoảng b hàng xóm và khoảng cách là d, BFS một chiều thăm cỡ b^d đỉnh.
- **Câu hỏi then chốt:** ta biết **cả hai đầu**. Tại sao không tìm từ cả hai phía? **BFS hai chiều** cho mỗi phía đi khoảng d/2 bước, tổng cộng cỡ 2·b^(d/2) đỉnh, nhỏ hơn rất nhiều.
- Mẹo đi kèm: **luôn mở rộng phía có biên nhỏ hơn**, để giữ hai biên cân bằng. Hai phía chạm nhau khi một từ vừa sinh ra nằm trong biên bên kia.

### Kiến thức cần có trước

- BFS theo tầng ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).
- Tập băm (`set`, `Set`, `HashSet`) để tra cứu và đánh dấu đã thăm.
- Biểu diễn đồ thị ngầm: không lưu cạnh, sinh hàng xóm khi cần.

### Ý tưởng và sơ đồ

Với `hit → cog`, từ điển `[hot, dot, dog, lot, log, cog]`: hai biên lớn dần từ hai phía và gặp nhau ở giữa.

```mermaid
flowchart LR
    subgraph F["Biên từ đầu"]
        H["hit"] --> HO["hot"]
        HO --> DO["dot"]
        HO --> LO["lot"]
    end
    subgraph B["Biên từ cuối"]
        C["cog"] --> DG["dog"]
        C --> LG["log"]
    end
    DO -. "chạm nhau" .-> DG
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["front = {begin}, back = {end}, length = 1"] --> Q{"Cả hai biên khác rỗng?"}
    Q -- "Không" --> Z(["Trả về 0"])
    Q -- "Có" --> SW["Đổi để front là biên nhỏ hơn"]
    SW --> G["Sinh mọi từ kề của front"]
    G --> M{"Có từ nằm trong back?"}
    M -- "Có" --> R(["Trả về length + 1"])
    M -- "Không" --> N["Từ chưa thăm → biên mới<br/>length += 1"] --> Q
```

`length` là số từ của chuỗi giữa hai biên hiện tại; mỗi lần mở rộng thêm một từ, và lúc hai biên chạm nhau thì thêm mắt nối cuối cùng.

### Các bước giải

1. Nếu từ đích không có trong từ điển, trả về 0. Bỏ cả hai đầu khỏi tập `unseen`.
2. `front = {begin}`, `back = {end}`, `length = 1`.
3. Khi cả hai biên khác rỗng:
   - đổi chỗ để `front` là biên nhỏ hơn;
   - với mỗi biến đổi một chữ cái của mỗi từ trong `front`: nếu thuộc `back` thì trả về `length + 1`; nếu thuộc `unseen` thì xóa khỏi `unseen` và đưa vào biên mới;
   - `front` = biên mới, `length += 1`.
4. Trả về 0.

### Độ phức tạp

- **Thời gian:** O(N·L·26), mỗi từ vào biên tối đa một lần (thực tế BFS hai chiều thăm ít hơn nhiều).
- **Bộ nhớ:** O(N·L) cho các tập.

### Sau bài này bạn nên biết

- **Đồ thị ngầm:** khi số đỉnh lớn nhưng hàng xóm sinh được nhanh, đừng xây danh sách kề.
- **BFS hai chiều** chỉ áp dụng khi biết trước trạng thái đích và cạnh đi được cả hai chiều; luôn mở rộng biên nhỏ hơn.
- Đánh dấu đã thăm **ngay khi đưa vào biên**, không đợi lúc lấy ra, để tránh trùng lặp.
- Cẩn thận đếm "số từ" chứ không phải "số bước": đáp án = số cạnh + 1.

### Bài nâng cao gợi ý

- [126. Word Ladder II](#p0126): liệt kê mọi chuỗi ngắn nhất; cần ghi cha theo tầng rồi quay lui.
- [433. Minimum Genetic Mutation](#p0433): cùng bài với bảng chữ cái gồm 4 ký tự.
- [752. Open the Lock](#p0752): BFS (có thể hai chiều) trên các trạng thái khóa số, có trạng thái cấm.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)
- [854. K-Similar Strings](#p0854) (Breadth-First Search, Hash Table, String)

---

## <a id="p0130"></a>130. Surrounded Regions

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/surrounded-regions/) · [Lời giải 4 ngôn ngữ](../../medium/0130-surrounded-regions/)

### Bài toán hỏi gì

Một lưới gồm các ô `'X'` và `'O'`. Mọi vùng ô `'O'` liên thông (theo bốn hướng) mà **không chạm tới mép lưới** đều bị `'X'` bao kín và phải đổi thành `'X'`. Sửa trực tiếp trên lưới.

### Cách nghĩ

- **Ngây thơ:** với mỗi vùng `'O'`, loang (flood fill) để thu thập cả vùng và kiểm tra có ô nào nằm ở mép không; nếu không thì đổi cả vùng. Làm được, nhưng phải giữ danh sách ô của từng vùng và quản lý hai trạng thái "đang xét" / "đã quyết định", khá rối.
- **Câu hỏi then chốt:** thay vì hỏi "vùng này có bị bao kín không?", hãy hỏi điều ngược lại, dễ hơn nhiều: **"ô `'O'` nào thoát được ra mép?"** Đó chính xác là các ô liên thông với một ô `'O'` **nằm trên mép**.
- Vậy chỉ cần loang **một lần**, bắt đầu từ mọi ô `'O'` trên mép, đánh dấu tạm các ô đến được bằng `'#'`. Mọi `'O'` còn lại chắc chắn bị bao kín.
- Đây là mẫu **"nghĩ ngược / bắt đầu từ biên"**: khi điều kiện khó kiểm tra cho từng vùng, hãy tìm phần bù của nó từ một nguồn chung.
- Dùng ngăn xếp tường minh thay cho đệ quy: lưới 200 × 200 toàn `'O'` có thể đệ quy sâu 40.000 tầng.

### Kiến thức cần có trước

- Duyệt lưới theo bốn hướng, kiểm tra biên.
- Flood fill bằng DFS/BFS (bài đếm đảo [200. Number of Islands](#p0200) là bài luyện cơ bản).
- Đánh dấu trực tiếp trên dữ liệu đầu vào thay cho mảng `visited` ([79. Word Search](09-quay-lui.md#p0079)).

### Ý tưởng và sơ đồ

Ví dụ lưới 4 × 4, mỗi dòng của sơ đồ là một hàng của lưới:

```mermaid
flowchart LR
    subgraph G1["Ban đầu"]
        R0["X X X X"]
        R1["X O O X"]
        R2["X X O X"]
        R3["X O X X"]
    end
    subgraph G2["Sau loang từ mép"]
        S0["X X X X"]
        S1["X O O X"]
        S2["X X O X"]
        S3["X # X X"]
    end
    subgraph G3["Sau khi quét"]
        T0["X X X X"]
        T1["X X X X"]
        T2["X X X X"]
        T3["X O X X"]
    end
    G1 --> G2 --> G3
```

Chỉ ô `'O'` ở hàng cuối chạm mép nên được đánh dấu `'#'`; ba ô `'O'` ở giữa không được loang tới nên bị đổi thành `'X'`.

Toàn bộ quy trình:

```mermaid
flowchart TD
    A["Đẩy mọi ô trên mép vào ngăn xếp"] --> B{"Ngăn xếp còn?"}
    B -- "Có" --> C{"Ô trong lưới và là 'O'?"}
    C -- "Có" --> D["Đổi thành '#'<br/>đẩy 4 ô kề"] --> B
    C -- "Không" --> B
    B -- "Không" --> E["Quét lưới:<br/>'O' thành 'X', '#' thành 'O'"]
```

### Các bước giải

1. Đẩy mọi ô trên bốn cạnh của lưới vào ngăn xếp.
2. Lấy từng ô; nếu nằm trong lưới và đang là `'O'` thì đổi thành `'#'` và đẩy bốn ô kề.
3. Quét toàn lưới: `'O'` → `'X'` (bị bao kín), `'#'` → `'O'` (khôi phục).

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được đánh dấu tối đa một lần và quét một lần.
- **Bộ nhớ:** O(m·n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- **Nghĩ ngược:** tìm những gì "thoát được" thay vì những gì "bị bao vây".
- **Đa nguồn:** loang từ nhiều điểm xuất phát cùng lúc bằng cách đẩy tất cả vào ngăn xếp/hàng đợi ngay từ đầu.
- Dùng ký hiệu tạm (`'#'`) để đánh dấu trên chính lưới, rồi khôi phục ở bước cuối.
- Kiểm tra biên khi lấy ra (thay vì khi đẩy vào) giúp code ngắn gọn, đổi lại ngăn xếp có thể chứa ô ngoài lưới.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): flood fill cơ bản, đếm số vùng.
- [1020. Number of Enclaves](#p1020): gần như cùng bài, đếm số ô đất không thoát ra mép được.
- [417. Pacific Atlantic Water Flow](#p0417): loang ngược từ hai biên khác nhau rồi lấy giao.

### Bài liên quan (cùng tag)

- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [1020. Number of Enclaves](#p1020) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0133"></a>133. Clone Graph

**Độ khó:** Trung bình · **Tag:** Hash Table, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/clone-graph/) · [Lời giải 4 ngôn ngữ](../../medium/0133-clone-graph/)

### Bài toán hỏi gì

Cho một nút của một đồ thị vô hướng liên thông, hãy tạo **bản sao sâu** của toàn bộ đồ thị: các nút mới hoàn toàn, cùng giá trị và cùng danh sách hàng xóm, không dùng chung nút nào với đồ thị gốc. Trả về bản sao của nút được cho.

### Cách nghĩ

- **Thử sao chép đệ quy ngây thơ:** sao nút hiện tại, rồi gọi đệ quy sao từng hàng xóm. Với cây thì ổn, nhưng đồ thị có **chu trình**: nút 1 gọi nút 2, nút 2 lại gọi nút 1... lặp vô hạn. Ngay cả khi không có chu trình, một nút tới được bằng hai đường sẽ bị sao **hai lần**, phá vỡ cấu trúc.
- **Câu hỏi then chốt:** khi gặp lại một nút gốc, làm sao biết nó đã được sao chưa, và nếu rồi thì bản sao ở đâu?
- Một **bảng băm từ nút gốc sang bản sao** trả lời cả hai câu: có khóa nghĩa là đã thăm (khỏi đi lại), giá trị chính là bản sao cần nối vào. Bảng này vừa là tập "đã thăm" của BFS/DFS, vừa là bảng tra để dựng cạnh.
- Thứ tự thao tác quan trọng: **tạo bản sao ngay khi phát hiện** nút (trước khi đưa vào hàng đợi), để mọi cạnh tới nút đó về sau đều nối được ngay.
- Chú ý: khóa phải là **chính đối tượng nút** (so theo danh tính), không phải giá trị, để bài vẫn đúng nếu giá trị trùng nhau.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- Duyệt BFS hoặc DFS với tập "đã thăm".
- Bảng băm với khóa là đối tượng ([1. Two Sum](01-mang-va-bang-bam.md#p0001) cho ý tưởng tra cứu O(1)).

### Ý tưởng và sơ đồ

Đồ thị vuông `1 - 2 - 3 - 4 - 1` (danh sách kề `[[2,4],[1,3],[2,4],[1,3]]`). Quá trình BFS:

```mermaid
flowchart TD
    S["map = {1: 1'}<br/>queue = [1]"] --> A["Lấy 1: gặp 2, 4 lần đầu<br/>tạo 2', 4', đưa vào queue<br/>1'.neighbors = [2', 4']"]
    A --> B["Lấy 2: 1 đã có, gặp 3 lần đầu<br/>tạo 3'<br/>2'.neighbors = [1', 3']"]
    B --> C["Lấy 4: 1, 3 đã có<br/>4'.neighbors = [1', 3']"]
    C --> D["Lấy 3: 2, 4 đã có<br/>3'.neighbors = [2', 4']"]
    D --> R(["Trả về 1'"])
```

Xử lý một cạnh `cur → nb`:

```mermaid
flowchart LR
    E["Cạnh cur → nb"] --> Q{"nb có trong map?"}
    Q -- "Chưa" --> N["map[nb] = bản sao mới<br/>đưa nb vào queue"]
    Q -- "Rồi" --> L
    N --> L["map[cur].neighbors<br/>thêm map[nb]"]
```

Mỗi cạnh vô hướng xuất hiện hai lần (từ hai đầu), và mỗi lần thêm vào danh sách của đúng một bản sao, nên thứ tự hàng xóm được giữ nguyên.

### Các bước giải

1. Nếu nút rỗng, trả về rỗng.
2. `map[node] = bản sao của node`, đưa `node` vào hàng đợi.
3. Lấy `cur` ra. Với mỗi hàng xóm `nb`: nếu chưa có trong `map`, tạo bản sao và đưa `nb` vào hàng đợi; sau đó thêm `map[nb]` vào hàng xóm của `map[cur]`.
4. Hàng đợi rỗng thì trả về `map[node]`.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi nút vào hàng đợi một lần, mỗi cạnh xét hai lần.
- **Bộ nhớ:** O(V) cho bảng băm và hàng đợi (chưa tính đồ thị kết quả).

### Sau bài này bạn nên biết

- Sao chép cấu trúc có chia sẻ hoặc chu trình luôn cần **bảng "gốc → bản sao"**; đây là mẫu chung cho mọi bài "deep copy".
- Tạo bản sao **lúc phát hiện**, không phải lúc lấy ra khỏi hàng đợi, để tránh tạo trùng.
- BFS hay DFS đều được; khác biệt chỉ là thứ tự thăm. DFS đệ quy gọn hơn nhưng có thể tràn ngăn xếp với đồ thị sâu.
- Kiểm tra bản sao thật sự "sâu": không nút nào của kết quả được là nút gốc. Bộ kiểm thử trong repo cố ý bắt lỗi này.

### Bài nâng cao gợi ý

- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138): sao chép danh sách có con trỏ ngẫu nhiên; cùng bảng "gốc → bản sao", và còn có mẹo bỏ được bảng.
- [200. Number of Islands](#p0200): BFS/DFS với tập đã thăm trên lưới, luyện phần duyệt.
- [207. Course Schedule](#p0207): duyệt đồ thị có hướng và phát hiện chu trình.
- [785. Is Graph Bipartite?](#p0785): BFS kèm một bảng gán nhãn cho từng nút, giống cách bảng băm ở đây gắn bản sao cho từng nút.

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](#p0924) (Breadth-First Search, Depth-First Search, Graph Theory, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Breadth-First Search, Depth-First Search, Graph Theory, Hash Table)
- [2368. Reachable Nodes With Restrictions](#p2368) (Breadth-First Search, Depth-First Search, Graph Theory, Hash Table)
- [3493. Properties Graph](#p3493) (Breadth-First Search, Depth-First Search, Graph Theory, Hash Table)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0200"></a>200. Number of Islands

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-islands/) · [Lời giải 4 ngôn ngữ](../../medium/0200-number-of-islands/)

### Bài toán hỏi gì

Một lưới gồm `'1'` (đất) và `'0'` (nước). Các ô đất kề nhau theo bốn hướng (trên, dưới, trái, phải) thuộc cùng một hòn đảo. Đếm số hòn đảo.

### Cách nghĩ

- **Nhìn lưới như một đồ thị:** mỗi ô đất là một đỉnh, nối cạnh với các ô đất kề nó. Một hòn đảo chính là một **thành phần liên thông**. Vậy câu hỏi trở thành "đồ thị này có bao nhiêu thành phần liên thông?".
- **Câu hỏi then chốt:** làm sao đếm mỗi thành phần đúng một lần? Quét lưới theo thứ tự; lần đầu gặp một ô đất **chưa được thăm**, đó chắc chắn là một hòn đảo mới. Ngay lập tức "loang" (flood fill) từ ô đó để đánh dấu toàn bộ hòn đảo, nhờ vậy các ô còn lại của đảo sẽ không bị đếm lại.
- Đánh dấu ở đâu? Có thể dùng mảng `visited`, nhưng gọn hơn là **"đánh chìm"** ô đất: đổi `'1'` thành `'0'` ngay trên lưới. Ô đã chìm thì tự nhiên bị bỏ qua.
- Loang bằng DFS đệ quy là ngắn nhất, nhưng lưới 300 × 300 toàn đất có thể đệ quy sâu 90.000 tầng và tràn ngăn xếp. Dùng **ngăn xếp tường minh** (hoặc hàng đợi BFS) an toàn hơn.
- Một hướng khác là **Union-Find**: hợp nhất mỗi ô đất với các ô đất kề, đếm số tập. Hữu ích khi đất được thêm dần theo thời gian.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng và kiểm tra biên.
- DFS/BFS trên đồ thị; đánh dấu trực tiếp trên dữ liệu đầu vào ([79. Word Search](09-quay-lui.md#p0079)).
- Bài loang từ biên [130. Surrounded Regions](#p0130) dùng đúng kỹ thuật flood fill này.

### Ý tưởng và sơ đồ

Lưới ví dụ (mỗi dòng của sơ đồ là một hàng). Có ba thành phần liên thông, được tô bằng ba nhóm:

```mermaid
flowchart LR
    subgraph D1["Đảo 1"]
        A00["(0,0)"] --- A01["(0,1)"]
        A00 --- A10["(1,0)"]
        A01 --- A11["(1,1)"]
        A10 --- A11
    end
    subgraph D2["Đảo 2"]
        B22["(2,2)"]
    end
    subgraph D3["Đảo 3"]
        C33["(3,3)"] --- C34["(3,4)"]
    end
```

(Lưới: `11000 / 11000 / 00100 / 00011`.)

Quy trình quét và đánh chìm:

```mermaid
flowchart TD
    S["Duyệt ô (r, c) theo hàng"] --> Q{"grid[r][c] == '1'?"}
    Q -- "Không" --> S
    Q -- "Có" --> C["islands += 1<br/>đổi ô thành '0', đẩy vào ngăn xếp"]
    C --> L{"Ngăn xếp còn?"}
    L -- "Có" --> P["Lấy một ô; mỗi ô kề là '1'<br/>thì đổi thành '0' và đẩy vào"] --> L
    L -- "Không" --> S
```

### Các bước giải

1. `islands = 0`.
2. Với mỗi ô `(r, c)` đang là `'1'`:
   - tăng `islands`;
   - đổi ô đó thành `'0'`, đẩy vào ngăn xếp;
   - khi ngăn xếp còn phần tử: lấy ra một ô, mỗi ô kề trong lưới còn là `'1'` thì đổi thành `'0'` và đẩy vào.
3. Trả về `islands`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô bị đánh chìm tối đa một lần và chỉ được xét một số hằng lần.
- **Bộ nhớ:** O(m·n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- **Lưới = đồ thị ngầm**: không cần xây danh sách kề, các cạnh được suy ra từ bốn hướng.
- Mẫu **"đếm thành phần liên thông"**: quét, gặp đỉnh chưa thăm thì tăng bộ đếm và loang hết thành phần đó.
- Đánh dấu khi **đẩy vào** ngăn xếp (không phải khi lấy ra) giúp mỗi ô không bị đẩy nhiều lần.
- Nếu không được sửa đầu vào, hãy dùng mảng `visited` riêng (hoặc khôi phục lưới sau khi đếm).
- Ba công cụ tương đương cho bài này: DFS, BFS, Union-Find; chọn Union-Find khi đồ thị thay đổi dần.

### Bài nâng cao gợi ý

- [695. Max Area of Island](#p0695): cùng khung loang, nhưng đếm diện tích từng đảo và lấy lớn nhất.
- [130. Surrounded Regions](#p0130): loang từ biên để tìm vùng bị bao kín.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông trên ma trận kề, hợp với DFS hoặc Union-Find.
- [994. Rotting Oranges](#p0994): BFS nhiều nguồn trên lưới, đếm số bước lan.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [1020. Number of Enclaves](#p1020) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0207"></a>207. Course Schedule

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule/) · [Lời giải 4 ngôn ngữ](../../medium/0207-course-schedule/)

### Bài toán hỏi gì

Có `n` môn học đánh số `0..n-1` và một danh sách cặp `[a, b]` nghĩa là phải học xong `b` rồi mới được học `a`. Hỏi có cách nào học hết tất cả các môn hay không.

### Cách nghĩ

- **Mô hình hóa trước đã:** mỗi môn là một đỉnh, mỗi điều kiện `[a, b]` là một cạnh có hướng `b → a` ("b mở khóa a"). Câu hỏi "học hết được không" trở thành câu hỏi thuần đồ thị: *đồ thị có hướng này có chu trình không?* Nếu có vòng `A → B → C → A`, mỗi môn trong vòng đều chờ môn trước nó, không môn nào bắt đầu được.
- **Ngây thơ:** với mỗi môn, DFS xem có quay lại chính nó không. Mỗi lần DFS mất O(V + E), làm cho mọi đỉnh thành O(V·(V + E)). Thừa, vì các lần DFS đi lại cùng một vùng đồ thị.
- **Câu hỏi mở khóa:** *môn nào có thể học ngay bây giờ?* Đó là môn không còn điều kiện nào chưa xong, tức **bậc vào bằng 0**. Học môn đó xong thì "gỡ" các cạnh đi ra từ nó, làm giảm bậc vào của các môn phụ thuộc; môn nào về 0 thì đến lượt nó. Đây chính là **thuật toán Kahn** (sắp xếp tô-pô bằng BFS).
- **Vì sao nó phát hiện chu trình:** các đỉnh trên một chu trình luôn giữ bậc vào ít nhất 1 (cạnh từ đỉnh đứng trước trong vòng không bao giờ được gỡ), nên chúng không bao giờ vào hàng đợi. Vậy chỉ cần đếm: số môn được "học" bằng `n` thì không có chu trình.
- Cách khác tương đương là DFS ba màu (trắng / đang thăm / xong): gặp lại đỉnh "đang thăm" là có cạnh ngược, tức có chu trình. Kahn được chọn vì không đệ quy (không lo tràn ngăn xếp) và dùng lại được nguyên văn cho [210. Course Schedule II](#p0210).

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề; khái niệm bậc vào của đỉnh trong đồ thị có hướng.
- BFS với hàng đợi (xem [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) để quen với việc duyệt theo lớp).
- Khái niệm chu trình và đồ thị có hướng không chu trình (DAG).

### Ý tưởng và sơ đồ

Ví dụ 4 môn với điều kiện `[1,0], [2,0], [3,1], [3,2]` (đồ thị bên trái), so với một đồ thị có vòng (bên phải):

```mermaid
flowchart LR
    subgraph DAG["Không chu trình: học được hết"]
        C0["Môn 0"] --> C1["Môn 1"]
        C0 --> C2["Môn 2"]
        C1 --> C3["Môn 3"]
        C2 --> C3
    end
    subgraph CYC["Có chu trình: kẹt"]
        D0["Môn 0"] --> D1["Môn 1"]
        D1 --> D2["Môn 2"]
        D2 --> D0
    end
```

Thuật toán Kahn chạy trên đồ thị bên trái, theo dõi bậc vào `indeg` sau mỗi bước:

```mermaid
flowchart TD
    S["indeg = [0,1,1,2]<br/>hàng đợi: 0"] --> A["Học 0, taken = 1<br/>giảm 1 và 2<br/>indeg = [0,0,0,2], đợi: 1, 2"]
    A --> B["Học 1, taken = 2<br/>giảm 3: indeg[3] = 1"]
    B --> C["Học 2, taken = 3<br/>giảm 3: indeg[3] = 0, đợi: 3"]
    C --> D["Học 3, taken = 4"]
    D --> R(["taken = n = 4: trả về true"])
```

Với đồ thị bên phải, ban đầu không môn nào có bậc vào 0, hàng đợi rỗng ngay từ đầu, `taken = 0 < 3`, trả về `false`.

### Các bước giải

1. Dựng danh sách kề `graph[b]` chứa các môn `a` cần `b`, đồng thời đếm `indegree[a]`.
2. Đưa mọi môn có `indegree = 0` vào hàng đợi.
3. Lấy một môn ra, tăng `taken`; với mỗi môn phụ thuộc, giảm bậc vào, nếu về 0 thì đưa vào hàng đợi.
4. Khi hàng đợi rỗng, trả về `taken == n`.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi đúng một lần và mỗi cạnh được gỡ đúng một lần.
- **Bộ nhớ:** O(V + E) cho danh sách kề, mảng bậc vào và hàng đợi.

### Sau bài này bạn nên biết

- Bài "có làm hết được không khi có ràng buộc trước–sau" gần như luôn là **phát hiện chu trình trên đồ thị có hướng**.
- Hai công cụ chuẩn: **Kahn (BFS theo bậc vào)** và **DFS ba màu**. Kahn cho luôn thứ tự tô-pô, DFS cho thứ tự hậu tố đảo ngược.
- Chú ý chiều cạnh: `[a, b]` nghĩa là `b → a`. Đảo chiều cạnh vẫn cho đúng câu trả lời có/không ở bài này, nhưng sẽ cho thứ tự ngược ở bài 210.
- Cạnh lặp (cùng một cặp xuất hiện hai lần) vẫn ổn với Kahn vì bậc vào được đếm và gỡ cùng số lần; khuyên tự vòng `[0, 0]` là một chu trình độ dài 1.

### Bài nâng cao gợi ý

- [210. Course Schedule II](#p0210): cùng thuật toán, nhưng phải trả về chính thứ tự học.
- [802. Find Eventual Safe States](#p0802): tìm các đỉnh không thể đi vào chu trình, làm Kahn trên đồ thị đảo chiều.
- [1462. Course Schedule IV](#p1462): trả lời nhiều truy vấn "môn này có phải điều kiện (gián tiếp) của môn kia", kết hợp tô-pô với lan truyền tập hợp.
- [630. Course Schedule III](11-tham-lam.md#p0630): tên giống nhưng là bài tham lam với hàng đợi ưu tiên, hữu ích để thấy cùng bối cảnh có thể dẫn tới kỹ thuật khác hẳn.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [2192. All Ancestors of a Node in a Directed Acyclic Graph](#p2192) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [797. All Paths From Source to Target](#p0797) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)

---

## <a id="p0210"></a>210. Course Schedule II

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0210-course-schedule-ii/)

### Bài toán hỏi gì

Cùng bối cảnh với [207. Course Schedule](#p0207): `n` môn học và các cặp `[a, b]` nghĩa là `b` phải học trước `a`. Lần này phải trả về **một** thứ tự học hợp lệ cho tất cả các môn, hoặc mảng rỗng nếu không tồn tại.

### Cách nghĩ

- Một thứ tự thỏa mọi ràng buộc "b trước a" chính là **thứ tự tô-pô** của đồ thị có hướng với cạnh `b → a`. Nó tồn tại khi và chỉ khi đồ thị không có chu trình.
- **Ngây thơ:** thử mọi hoán vị rồi kiểm tra, O(n!·E). Vô vọng. Câu hỏi đúng là: *môn nào được phép đứng đầu?* Chỉ những môn chưa có điều kiện nào, tức bậc vào 0. Đặt một môn như vậy lên đầu, xóa nó khỏi đồ thị, và bài toán thu nhỏ thành chính nó với `n - 1` môn.
- Lặp lại ý đó một cách hiệu quả chính là **thuật toán Kahn**: hàng đợi chứa các môn đang "sẵn sàng", lấy ra theo thứ tự nào cũng được. Thứ tự lấy ra khỏi hàng đợi là đáp án, vì một môn chỉ vào hàng đợi khi **mọi** môn điều kiện của nó đã được lấy ra trước.
- Nếu có chu trình, các môn trên chu trình không bao giờ sẵn sàng; danh sách thu được ngắn hơn `n`, và ta trả về `[]`. Như vậy bài 207 và 210 là cùng một vòng lặp, chỉ khác ở chỗ ta ghi lại thứ tự thay vì chỉ đếm.
- **Nhiều đáp án:** khi hàng đợi có nhiều môn cùng lúc, chọn môn nào trước cũng đúng. Vì thế các test trong kho liệt kê mọi thứ tự hợp lệ cho đầu vào nhỏ.

### Kiến thức cần có trước

- [207. Course Schedule](#p0207): mô hình đồ thị và thuật toán Kahn để phát hiện chu trình.
- BFS bằng hàng đợi; danh sách kề và bậc vào.

### Ý tưởng và sơ đồ

Với `n = 4`, điều kiện `[1,0], [2,0], [3,1], [3,2]`, các "lớp" sẵn sàng hiện ra lần lượt. Trong một lớp, thứ tự là tùy ý:

```mermaid
flowchart LR
    L0["Lớp 1<br/>môn 0"] --> L1["Lớp 2<br/>môn 1, môn 2<br/>(thứ tự tùy ý)"]
    L1 --> L2["Lớp 3<br/>môn 3"]
    L2 --> OUT(["[0,1,2,3] hoặc [0,2,1,3]"])
```

Mảng `order` vừa là kết quả vừa là hàng đợi (con trỏ `head` chạy phía sau):

```mermaid
flowchart TD
    I["order = [0], head = 0"] --> A["Lấy 0: giảm 1, 2 về 0<br/>order = [0,1,2]"]
    A --> B["Lấy 1: indeg[3] = 1"]
    B --> C["Lấy 2: indeg[3] = 0<br/>order = [0,1,2,3]"]
    C --> D["Lấy 3: không còn ai"]
    D --> Q{"len(order) == n?"}
    Q -- "Có" --> OK(["Trả về order"])
    Q -- "Không" --> NO(["Có chu trình: trả về []"])
```

### Các bước giải

1. Dựng danh sách kề `b → a` và đếm bậc vào của mỗi môn.
2. Đưa mọi môn có bậc vào 0 vào `order` (dùng làm hàng đợi).
3. Lần lượt xử lý `order[head]`: giảm bậc vào các môn phụ thuộc, môn nào về 0 thì nối vào cuối `order`.
4. Nếu `order` đủ `n` môn thì trả về nó, ngược lại trả về mảng rỗng.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh và mỗi cạnh được xử lý một lần.
- **Bộ nhớ:** O(V + E) cho đồ thị, mảng bậc vào và thứ tự.

### Sau bài này bạn nên biết

- **Sắp xếp tô-pô = "lấy liên tục những gì không còn phụ thuộc"**. Mẫu này xuất hiện trong lập lịch build, cài gói phần mềm, thứ tự tính ô bảng tính.
- Dùng chính mảng kết quả làm hàng đợi là mẹo gọn, tránh cấp phát thêm.
- Muốn thứ tự **nhỏ nhất theo từ điển** thì thay hàng đợi bằng hàng đợi ưu tiên (min-heap).
- Cách DFS: thêm đỉnh vào danh sách khi đã duyệt xong mọi con (hậu tố), rồi đảo ngược. Phải dùng ba màu để còn phát hiện chu trình.
- Khi kiểm thử, nhớ rằng đáp án không duy nhất: so khớp với tập đáp án hợp lệ hoặc kiểm tra tính hợp lệ, đừng so với một thứ tự cố định.

### Bài nâng cao gợi ý

- [1203. Sort Items by Groups Respecting Dependencies](#p1203): sắp xếp tô-pô hai tầng (giữa các nhóm và bên trong nhóm).
- [2115. Find All Possible Recipes from Given Supplies](#p2115): Kahn trên đồ thị nguyên liệu → món ăn, với đỉnh là chuỗi.
- [329. Longest Increasing Path in a Matrix](#p0329): lưới ngầm là một DAG; có thể giải bằng Kahn theo lớp hoặc DFS có ghi nhớ.
- [310. Minimum Height Trees](#p0310): cùng ý "bóc lớp theo bậc" nhưng trên cây vô hướng, bóc dần từ lá vào tâm.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [1462. Course Schedule IV](#p1462) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p0310"></a>310. Minimum Height Trees

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-height-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0310-minimum-height-trees/)

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh. Có thể chọn bất kỳ đỉnh nào làm gốc; hãy trả về **mọi** đỉnh mà khi làm gốc thì chiều cao cây là nhỏ nhất (thứ tự tùy ý).

### Cách nghĩ

- **Ngây thơ:** BFS từ mỗi đỉnh để đo chiều cao, O(n²). Với n đến 2·10⁴, quá chậm.
- **Quan sát then chốt:** chiều cao khi chọn gốc `r` là khoảng cách từ `r` đến lá xa nhất. Lá xa nhất luôn nằm ở một đầu của **đường đi dài nhất** (đường kính) của cây. Đặt gốc ở **giữa** đường kính thì hai đầu cách đều nhất, nên chiều cao nhỏ nhất.
- Do đó đáp án là **tâm** của cây: một đỉnh nếu đường kính có số đỉnh lẻ, hai đỉnh kề nhau nếu chẵn. Không bao giờ có quá hai đáp án.
- **Tìm tâm thế nào cho gọn?** Bóc lá: xóa cùng lúc mọi lá hiện tại, vài đỉnh kề với chúng trở thành lá mới; lặp lại. Mỗi vòng, mọi đường dài nhất ngắn đi một đỉnh ở mỗi đầu, nên khi còn ≤ 2 đỉnh thì đó chính là tâm.
- Đây là **sắp xếp topo theo bậc** (thuật toán Kahn) áp dụng cho đồ thị vô hướng: "lá" là đỉnh bậc 1, thay cho "đỉnh bậc vào 0".

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, bậc của đỉnh.
- BFS theo tầng ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).
- Sắp xếp topo kiểu Kahn ([207. Course Schedule](#p0207)).

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, cạnh `3-0, 3-1, 3-2, 3-4, 5-4`:

```mermaid
flowchart LR
    N0(("0")) --- N3(("3"))
    N1(("1")) --- N3
    N2(("2")) --- N3
    N3 --- N4(("4"))
    N4 --- N5(("5"))
```

Các vòng bóc lá:

```mermaid
flowchart TD
    A["Vòng 1: lá = 0, 1, 2, 5<br/>còn lại 6 - 4 = 2 đỉnh"] --> B["Bậc của 3 giảm từ 4 xuống 1<br/>bậc của 4 giảm từ 2 xuống 1"]
    B --> C["Lá mới: 3, 4"]
    C --> R(["Còn 2 đỉnh: đáp án [3, 4]"])
```

Đường kính ở đây là `0 - 3 - 4 - 5` (4 đỉnh, chẵn), nên tâm gồm hai đỉnh giữa là 3 và 4.

### Các bước giải

1. Nếu `n <= 2`, trả về mọi đỉnh.
2. Dựng danh sách kề và mảng bậc; tầng lá đầu tiên là mọi đỉnh bậc 1.
3. Khi số đỉnh còn lại lớn hơn 2: trừ số lá khỏi số đỉnh còn lại; với mỗi lá, giảm bậc các đỉnh kề; đỉnh nào giảm về 1 vào tầng lá kế tiếp.
4. Tầng lá cuối cùng (1 hoặc 2 đỉnh) là đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh bị xóa đúng một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và các tầng lá.

### Sau bài này bạn nên biết

- **Tâm của cây** nằm giữa đường kính, và có tối đa hai tâm.
- Kỹ thuật **bóc lá theo tầng** là sắp xếp topo cho đồ thị vô hướng; dùng được khi cần "đi từ ngoài vào trong".
- Trường hợp biên: `n = 1` (không có cạnh) và `n = 2` phải xử lý riêng, vì không có đỉnh bậc 1 hoặc mọi đỉnh đều là lá.
- Cách khác: BFS hai lần để tìm đường kính, rồi lấy đỉnh giữa của đường đi đó.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): sắp xếp topo Kahn trên đồ thị có hướng, cùng cơ chế đếm bậc.
- [834. Sum of Distances in Tree](#p0834): tính đại lượng theo mọi gốc bằng kỹ thuật đổi gốc (rerooting).
- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543): tính đường kính cây bằng DFS, nền tảng cho quan sát của bài này.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [1462. Course Schedule IV](#p1462) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p0329"></a>329. Longest Increasing Path in a Matrix

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../hard/0329-longest-increasing-path-in-a-matrix/)

### Bài toán hỏi gì

Trong một lưới số nguyên, tìm độ dài đường đi dài nhất, mỗi bước đi lên, xuống, trái hoặc phải, sao cho giá trị tăng ngặt sau mỗi bước.

### Cách nghĩ

- **Vét cạn:** từ mỗi ô, DFS thử mọi đường tăng. Số đường có thể tăng theo cấp số mũ.
- **Nhận xét then chốt:** vẽ một cạnh từ mỗi ô sang hàng xóm **lớn hơn ngặt**. Vì giá trị tăng ngặt dọc theo cạnh, đồ thị này **không thể có chu trình**: nó là một DAG. Không cần mảng `visited` như các bài DFS lưới thông thường, và bài toán trở thành **đường đi dài nhất trên DAG**.
- **Cách 1, DFS ghi nhớ:** `best(ô) = 1 + max(best(hàng xóm lớn hơn))`. Đường dài nhất bắt đầu từ một ô không phụ thuộc vào cách ta đến ô đó, nên mỗi ô chỉ cần tính một lần. Gọn, nhưng đệ quy có thể sâu tới số ô (40.000 với lưới 200×200), dễ tràn ngăn xếp ở Python.
- **Cách 2, sắp xếp tô pô theo tầng (dùng ở đây):** đếm cho mỗi ô số hàng xóm **nhỏ hơn** nó (bậc vào). Các ô bậc vào 0 là các "đáy", tầng đầu tiên. Bóc từng tầng như thuật toán Kahn: bỏ một tầng đi, giảm bậc vào của các hàng xóm lớn hơn; ô nào về 0 thuộc tầng kế tiếp. **Số tầng chính là độ dài đường dài nhất**, vì mỗi ô ở tầng t có một đường dài đúng t đi tới nó.
- Cách 2 chạy hoàn toàn bằng vòng lặp, không lo độ sâu đệ quy.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng (như [200. Number of Islands](#p0200)).
- Sắp xếp tô pô bằng thuật toán Kahn ([207. Course Schedule](#p0207)).
- Quy hoạch động / ghi nhớ trên đồ thị không chu trình.

### Ý tưởng và sơ đồ

Lưới `[[9, 9, 4], [6, 6, 8], [2, 1, 1]]`, đường dài nhất là `1 → 2 → 6 → 9`:

```mermaid
flowchart LR
    T1["Tầng 1 (đáy):<br/>4, 1, 1"] --> T2["Tầng 2:<br/>6 ở giữa, 2"]
    T2 --> T3["Tầng 3:<br/>9 ở giữa trên, 8, 6 bên trái"]
    T3 --> T4["Tầng 4:<br/>9 ở góc trên trái"]
    T4 --> R(["4 tầng → đáp án 4"])
```

Hai số 1 ở hàng dưới và số 4 ở góc trên phải không có hàng xóm nhỏ hơn nên bắt đầu ở tầng 1. Số 8 có ba hàng xóm nhỏ hơn (4, 1 và số 6 ở giữa), nên phải chờ cả số 6 ở tầng 2 được bóc mới vào tầng 3: tầng của một ô bằng độ dài đường tăng dài nhất **kết thúc** tại ô đó.

Vòng lặp xử lý một tầng:

```mermaid
flowchart TD
    A["Tính bậc vào = số hàng xóm nhỏ hơn"] --> B["layer = các ô bậc vào 0"]
    B --> Q{"layer rỗng?"}
    Q -- "Không" --> C["length += 1"]
    C --> D["Với mỗi ô và mỗi hàng xóm lớn hơn:<br/>giảm bậc vào; về 0 thì vào tầng sau"]
    D --> Q
    Q -- "Có" --> R(["Trả về length"])
```

### Các bước giải

1. Với mỗi ô, đếm số hàng xóm có giá trị nhỏ hơn: đó là bậc vào.
2. Đưa mọi ô bậc vào 0 vào `layer`; `length = 0`.
3. Khi `layer` khác rỗng: tăng `length`; với mỗi ô trong tầng, mỗi hàng xóm lớn hơn bị giảm bậc vào, về 0 thì thêm vào tầng sau.
4. Trả về `length`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô và mỗi cạnh (tối đa 4 cạnh mỗi ô) được xử lý hằng số lần.
- **Bộ nhớ:** O(m · n) cho bậc vào và các tầng.

### Sau bài này bạn nên biết

- **Điều kiện "tăng ngặt" biến lưới thành DAG**: khi thấy điều đó, hãy nghĩ ngay tới ghi nhớ hoặc sắp xếp tô pô, và bỏ mảng `visited`.
- Đường dài nhất trên DAG = **số tầng** khi bóc theo Kahn, một mẹo đẹp tránh đệ quy sâu.
- Với các giá trị **bằng nhau**, không có cạnh nào giữa chúng; nhớ dùng so sánh ngặt ở cả lúc đếm bậc vào lẫn lúc giảm.
- Nếu dùng DFS đệ quy trong Python, cần tăng giới hạn đệ quy hoặc chuyển sang vòng lặp.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): phiên bản một chiều của "dãy tăng dài nhất".
- [210. Course Schedule II](#p0210): thuật toán Kahn trả về thứ tự tô pô đầy đủ.
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328): cùng DAG trên lưới, nhưng đếm số đường thay vì tìm đường dài nhất.

### Bài liên quan (cùng tag)

- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory, Matrix, Memoization, Topological Sort)
- [1728. Cat and Mouse II](#p1728) (Array, Dynamic Programming, Graph Theory, Matrix, Memoization, Topological Sort)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [773. Sliding Puzzle](#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [851. Loud and Rich](#p0851) (Array, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)

---

## <a id="p0332"></a>332. Reconstruct Itinerary

**Độ khó:** Khó · **Tag:** Array, String, Depth-First Search, Graph Theory, Sorting, Heap (Priority Queue), Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/reconstruct-itinerary/) · [Lời giải 4 ngôn ngữ](../../hard/0332-reconstruct-itinerary/)

### Bài toán hỏi gì

Cho danh sách vé máy bay dạng `[đi, đến]`. Hãy dựng một hành trình xuất phát từ `"JFK"` dùng **mỗi vé đúng một lần**. Nếu có nhiều hành trình, chọn hành trình nhỏ nhất theo thứ tự từ điển khi đọc như một danh sách sân bay.

### Cách nghĩ

- **Mô hình hóa:** sân bay là đỉnh, mỗi vé là một cạnh có hướng. Hành trình đi qua mọi cạnh đúng một lần là **đường đi Euler**. Đề đảm bảo đường như vậy tồn tại.
- **Tham lam ngây thơ:** luôn bay tới sân bay nhỏ nhất. Sai: có thể bay vào một "ngõ cụt" khi còn vé chưa dùng. Ví dụ từ JFK có vé đi `KUL` và `NRT`, chỉ `NRT` có vé quay về JFK. Tham lam đi `KUL` trước và kẹt lại.
- **Quay lui:** thử, nếu kẹt thì lùi lại. Đúng nhưng có thể rất chậm.
- **Câu hỏi mở khóa:** *"Khi ta kẹt ở một sân bay, sân bay đó nằm ở đâu trong hành trình?"* Kẹt nghĩa là không còn vé đi ra, nên nó **phải là điểm cuối** của phần hành trình còn lại. Thay vì lùi lại, ta **ghi nó vào cuối kết quả** và quay về sân bay trước đó để đi tiếp các vé còn lại. Đây là **thuật toán Hierholzer**.
- Các sân bay bị "chốt" theo thứ tự ngược với hành trình, nên cuối cùng đảo ngược danh sách. Nhánh ngõ cụt bị chốt trước, vì thế nó tự động rơi vào **cuối** hành trình, sau vòng đi rồi quay lại. Và vì luôn thử điểm đến nhỏ nhất trước, kết quả là hành trình nhỏ nhất theo từ điển.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, DFS bằng ngăn xếp.
- Khái niệm đường đi Euler: mỗi cạnh dùng đúng một lần (khác với đường Hamilton, mỗi đỉnh một lần).
- Sắp xếp chuỗi theo thứ tự từ điển.

### Ý tưởng và sơ đồ

Ví dụ vé: `JFK→KUL`, `JFK→NRT`, `NRT→JFK`:

```mermaid
flowchart TD
    A["stack: JFK"] --> B["Đi vé nhỏ nhất JFK→KUL<br/>stack: JFK, KUL"]
    B --> C["KUL hết vé: chốt KUL<br/>route: KUL"]
    C --> D["JFK còn vé →NRT<br/>stack: JFK, NRT"]
    D --> E["NRT→JFK<br/>stack: JFK, NRT, JFK"]
    E --> F["JFK hết vé: chốt<br/>route: KUL, JFK"]
    F --> G["Chốt NRT, rồi JFK<br/>route: KUL, JFK, NRT, JFK"]
    G --> R(["Đảo ngược: JFK, NRT, JFK, KUL"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    T["Xem sân bay trên đỉnh ngăn xếp"] --> Q{"Còn vé đi ra?"}
    Q -- "Còn" --> P["Lấy vé tới sân bay nhỏ nhất,<br/>đẩy sân bay đó vào ngăn xếp"]
    Q -- "Hết" --> O["Lấy ra khỏi ngăn xếp,<br/>thêm vào route"]
```

Sắp xếp danh sách kề **giảm dần** để lấy phần tử nhỏ nhất bằng thao tác bỏ phần tử cuối, O(1).

### Các bước giải

1. Dựng danh sách kề, sắp xếp mỗi danh sách giảm dần.
2. `stack = ["JFK"]`, `route = []`.
3. Khi ngăn xếp chưa rỗng: nếu sân bay trên đỉnh còn vé thì lấy điểm đến cuối danh sách (nhỏ nhất) đẩy vào; ngược lại lấy sân bay ra và thêm vào `route`.
4. Trả về `route` đảo ngược.

### Độ phức tạp

- **Thời gian:** O(E log E) cho việc sắp xếp; phần duyệt chỉ O(E).
- **Bộ nhớ:** O(E) cho đồ thị, ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- **"Dùng mọi cạnh đúng một lần"** là tín hiệu của đường đi Euler và thuật toán Hierholzer.
- Hierholzer thêm đỉnh vào kết quả **khi rời khỏi** nó (hậu thứ tự), rồi đảo ngược: đây là chìa khóa xử lý ngõ cụt mà không cần quay lui.
- Vé có thể **trùng nhau** (cùng cặp đi, đến), nên dùng danh sách chứ không dùng tập hợp.
- Viết bằng ngăn xếp tường minh để tránh đệ quy sâu.

### Bài nâng cao gợi ý

- [753. Cracking the Safe](#p0753): dựng chuỗi de Bruijn, thực chất là một chu trình Euler.
- [2097. Valid Arrangement of Pairs](#p2097): đường Euler tổng quát, phải tự tìm đỉnh xuất phát theo bậc vào, bậc ra.
- [207. Course Schedule](#p0207): một bài đồ thị có hướng khác, để phân biệt "mỗi cạnh một lần" với "thứ tự tô pô".

### Bài liên quan (cùng tag)

- [2097. Valid Arrangement of Pairs](#p2097) (Array, Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, Semi-Eulerian Graph)
- [753. Cracking the Safe](#p0753) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, String)
- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Graph Theory, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Depth-First Search, Sorting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Heap (Priority Queue), Sorting, String)
- [721. Accounts Merge](#p0721) (Array, Depth-First Search, Sorting, String)

---

## <a id="p0399"></a>399. Evaluate Division

**Độ khó:** Trung bình · **Tag:** Array, String, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Shortest Path, Bellman–Ford Algorithm, Floyd–Warshall Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-division/) · [Lời giải 4 ngôn ngữ](../../medium/0399-evaluate-division/)

### Bài toán hỏi gì

Ta biết một số tỉ số dạng `a / b = v` giữa các biến được đặt tên. Với mỗi truy vấn `c / d`, hãy tính giá trị nếu có thể suy ra từ các tỉ số đã biết, ngược lại trả về `-1.0` (kể cả khi biến chưa từng xuất hiện).

### Cách nghĩ

- **Mô hình hóa thành đồ thị:** mỗi biến là một đỉnh; `a / b = v` cho cạnh `a → b` trọng số `v` và cạnh `b → a` trọng số `1/v`. Truy vấn `c / d` là **tích các trọng số trên một đường đi** từ `c` tới `d`. Không có đường đi thì trả về -1.
- **Cách 1, DFS/BFS cho mỗi truy vấn:** O(V + E) mỗi truy vấn. Với dữ liệu nhỏ của đề, cách này hoàn toàn ổn và là cách nghĩ đầu tiên nên có.
- **Câu hỏi mở khóa:** *"Có thể biểu diễn mọi biến trong cùng một nhóm theo **một biến đại diện** không?"* Có: nếu các biến liên thông thì mỗi biến bằng một hằng số nhân với đại diện của nhóm. Khi đó `c / d = (c / gốc) / (d / gốc)`.
- Đây đúng là **union-find có trọng số**: ngoài `parent[x]`, lưu thêm `weight[x] = x / parent[x]`. Hàm `find` vừa tìm gốc vừa **nén đường đi** và nhân dồn trọng số để `weight[x]` trở thành `x / gốc`.
- **Hợp nhất `a / b = v`:** biết `a = wa · ra` và `b = wb · rb`. Gắn `ra` dưới `rb` thì cần `ra / rb`. Từ `a = v · b` suy ra `wa · ra = v · wb · rb`, nên `ra / rb = v · wb / wa`.
- Hai biến khác gốc nghĩa là không liên thông, đáp án -1. Biến lạ cũng -1, kể cả truy vấn `x / x` với `x` lạ.

### Kiến thức cần có trước

- Duyệt đồ thị DFS/BFS (xem [200. Number of Islands](#p0200)).
- Union-find cơ bản với nén đường đi (xem [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) cho một ứng dụng).
- Tính chất bắc cầu của tỉ số: `a/b · b/c = a/c`.

### Ý tưởng và sơ đồ

Đồ thị của ví dụ `a / b = 2`, `b / c = 3`:

```mermaid
flowchart LR
    A(("a")) -- "2" --> B(("b"))
    B -- "1/2" --> A
    B -- "3" --> C(("c"))
    C -- "1/3" --> B
```

Truy vấn `a / c` là tích trên đường `a → b → c`: `2 · 3 = 6`.

Cùng ví dụ bằng union-find có trọng số (`weight[x] = x / parent[x]`):

```mermaid
flowchart TD
    S["Ban đầu: mỗi biến là gốc, weight = 1"] --> U1["a/b = 2: gắn a dưới b<br/>weight[a] = 2·1/1 = 2"]
    U1 --> U2["b/c = 3: gắn b dưới c<br/>weight[b] = 3·1/1 = 3"]
    U2 --> F["find(a): a → b → c<br/>nén: weight[a] = 2·3 = 6"]
    F --> Q["a/c = weight[a] / weight[c] = 6 / 1 = 6"]
    Q --> R(["b/a = 3 / 6 = 0.5"])
```

### Các bước giải

1. Với mỗi phương trình `a / b = v`: thêm biến mới làm gốc với trọng số 1.
2. Tìm `ra = find(a)`, `rb = find(b)`. Nếu khác nhau: `parent[ra] = rb`, `weight[ra] = v · weight[b] / weight[a]`.
3. Với mỗi truy vấn `c / d`: nếu một trong hai biến chưa biết, hoặc `find(c) != find(d)`, trả về `-1.0`; ngược lại trả về `weight[c] / weight[d]`.

### Độ phức tạp

- **Thời gian:** O((E + Q) · α(V)), gần tuyến tính, với E phương trình, Q truy vấn và V biến.
- **Bộ nhớ:** O(V) cho hai bảng `parent` và `weight`.

### Sau bài này bạn nên biết

- **Union-find có trọng số** trả lời câu hỏi "quan hệ giữa hai phần tử" chứ không chỉ "có cùng nhóm không". Mẫu này dùng cho tỉ số, hiệu số, chẵn lẻ...
- Luôn nhớ thứ tự: gọi `find` để cập nhật trọng số **trước khi** đọc `weight[x]`.
- Bẫy: biến chưa xuất hiện trả về -1 ngay cả với `x / x`; còn biến đã biết thì `x / x = 1`.
- Kết quả là số thực, so sánh với sai số nhỏ thay vì so bằng tuyệt đối.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): union-find hoặc DFS cơ bản để đếm thành phần liên thông.
- [990. Satisfiability of Equality Equations](#p0990): union-find trên các ràng buộc bằng và khác giữa biến.
- [684. Redundant Connection](#p0684): union-find phát hiện cạnh tạo chu trình.
- [721. Accounts Merge](#p0721): gộp nhóm theo khóa chuỗi, luyện union-find với bảng băm.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0407"></a>407. Trapping Rain Water II

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/trapping-rain-water-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0407-trapping-rain-water-ii/)

### Bài toán hỏi gì

Cho một lưới độ cao của địa hình. Sau khi mưa, nước đọng lại trong các vùng trũng; tính tổng thể tích nước bị giữ lại.

### Cách nghĩ

- **Thử mở rộng bài 1 chiều [42. Trapping Rain Water](02-hai-con-tro.md#p0042):** ở đó mực nước tại một cột là `min(cao nhất bên trái, cao nhất bên phải)`. Sang 2 chiều, áp dụng `min` của bốn hướng là **sai**: nước có thể thoát theo đường quanh co, không theo đường thẳng.
- **Đổi câu hỏi:** mực nước trên một ô bị giới hạn bởi điều gì? Bởi **chỗ thấp nhất của bức tường** bao quanh nó, tức điểm thấp nhất mà nước phải vượt qua để thoát ra ngoài. Nói cách khác: trên mọi đường từ ô ra biên, lấy độ cao lớn nhất dọc đường; mực nước là giá trị nhỏ nhất của các giá trị đó.
- **Ý tưởng "nước dâng từ ngoài vào":** bức tường ban đầu là toàn bộ biên (biên không giữ nước). Luôn lấy ô **thấp nhất** của tường ra (dùng min-heap). Không có cách nào để nước thoát qua chỗ khác thấp hơn, nên mọi ô hàng xóm chưa thăm có mực nước chính là độ cao này. Nếu hàng xóm thấp hơn, nó chứa `level - h` nước; sau khi được lấp, nó trở thành một phần tường mới với độ cao `max(level, h)`.
- Đây chính là **Dijkstra** với "khoảng cách" là độ cao lớn nhất trên đường đi (bài toán đường đi minimax), hàng đợi ưu tiên đảm bảo mỗi ô được chốt với giá trị nhỏ nhất.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (min-heap).
- BFS trên lưới, đánh dấu ô đã thăm ([200. Number of Islands](#p0200)).
- Bài 1 chiều [42. Trapping Rain Water](02-hai-con-tro.md#p0042) và ý tưởng "mực nước bị chặn bởi bờ thấp hơn".
- Dijkstra ở mức ý tưởng: luôn mở rộng đỉnh có giá trị nhỏ nhất.

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    A["Đưa mọi ô biên vào min-heap<br/>đánh dấu đã thăm"] --> B["Lấy ô thấp nhất (level, r, c)"]
    B --> C{"Hàng xóm chưa thăm<br/>độ cao h"}
    C -- "h < level" --> W["Cộng level - h nước<br/>đẩy (level, hàng xóm)"]
    C -- "h >= level" --> P["Không có nước<br/>đẩy (h, hàng xóm)"]
    W --> Q{"Heap rỗng?"}
    P --> Q
    Q -- "Chưa" --> B
    Q -- "Rồi" --> R(["Trả tổng nước"])
```

Ví dụ nhỏ: lưới 3 × 3 tường cao 5, giữa sâu 0, nhưng một ô tường bên phải chỉ cao 1:

```mermaid
flowchart LR
    W1["Tường: 5 5 5 / 5 . 1 / 5 5 5"] --> L["Ô thấp nhất của tường<br/>là ô cao 1"]
    L --> M["Ô giữa (cao 0) được mở<br/>từ ô cao 1"]
    M --> R(["Chứa 1 - 0 = 1 đơn vị<br/>nước tràn qua chỗ thấp"])
```

Ở ví dụ này, công thức lấy `min` theo bốn hướng thẳng tình cờ vẫn cho 1. Nhưng khi đường thoát quanh co (như một rãnh hình chữ L dẫn ra biên), công thức thẳng hướng cho kết quả quá lớn, còn heap thì luôn đúng.

### Các bước giải

1. Nếu lưới có ít hơn 3 hàng hoặc 3 cột, trả 0.
2. Đẩy mọi ô biên vào min-heap theo độ cao, đánh dấu đã thăm.
3. Lặp: lấy ô `(level, r, c)` thấp nhất; với mỗi hàng xóm chưa thăm độ cao `h`, đánh dấu, cộng `max(0, level - h)`, đẩy vào heap với độ cao `max(level, h)`.
4. Trả tổng.

### Độ phức tạp

- **Thời gian:** O(mn log(mn)), mỗi ô vào và ra heap một lần.
- **Bộ nhớ:** O(mn) cho heap và mảng đánh dấu.

### Sau bài này bạn nên biết

- Mở rộng bài 1 chiều sang 2 chiều thường đòi hỏi một ý tưởng mới; "hai phía" trở thành "bức tường bao quanh".
- **Đường đi minimax** (tối thiểu hóa giá trị lớn nhất trên đường) giải bằng Dijkstra với phép `max` thay cho phép cộng.
- Mẫu **BFS nhiều nguồn từ biên** vào trong xuất hiện ở nhiều bài lưới.
- JS/TS không có heap sẵn: hãy tự viết heap nhị phân gọn gàng.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): phiên bản 1 chiều, giải bằng hai con trỏ.
- [778. Swim in Rising Water](#p0778): đường đi minimax trên lưới, cùng mẫu heap.
- [1631. Path With Minimum Effort](#p1631): Dijkstra với chi phí là chênh lệch lớn nhất trên đường.
- [417. Pacific Atlantic Water Flow](#p0417): cũng đi từ biên vào trong để xét nước chảy.

### Bài liên quan (cùng tag)

- [675. Cut Off Trees for Golf Event](#p0675) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1263. Minimum Moves to Move a Box to Their Target Location](#p1263) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1631. Path With Minimum Effort](#p1631) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [2146. K Highest Ranked Items Within a Price Range](#p2146) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)

---

## <a id="p0417"></a>417. Pacific Atlantic Water Flow

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/) · [Lời giải 4 ngôn ngữ](../../medium/0417-pacific-atlantic-water-flow/)

### Bài toán hỏi gì

Cho lưới độ cao. Nước chảy từ một ô sang ô kề có độ cao bằng hoặc thấp hơn. Thái Bình Dương chạm cạnh trên và cạnh trái, Đại Tây Dương chạm cạnh dưới và cạnh phải. Liệt kê mọi ô mà nước từ đó chảy được ra **cả hai** đại dương.

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô chạy một DFS xuống dốc, xem có chạm được cạnh của từng đại dương không. Mỗi lần tìm kiếm O(mn), tổng O((mn)²), và lặp lại rất nhiều công việc.
- **Câu hỏi then chốt: đi theo chiều nào?** Có mn ô xuất phát nhưng chỉ có **hai đích**. Khi nhiều nguồn cùng hỏi về ít đích, hãy **đảo chiều**: xuất phát từ đích và đi ngược lại.
- Ngược chiều của "chảy xuống" là **"leo lên"**: từ các ô ven biển, đi sang ô kề có độ cao **lớn hơn hoặc bằng**. Mọi ô leo tới được đều có một đường chảy xuống ngược lại ra biển đó.
- Làm hai lượt tìm kiếm nhiều nguồn: một lượt từ toàn bộ bờ Thái Bình Dương, một lượt từ bờ Đại Tây Dương. Đáp án là **giao** của hai tập ô đến được. Mỗi lượt thăm mỗi ô tối đa một lần, nên tổng chỉ O(mn).

### Kiến thức cần có trước

- DFS/BFS trên lưới và đánh dấu đã thăm ([200. Number of Islands](#p0200)).
- Tìm kiếm nhiều nguồn: đưa mọi điểm xuất phát vào ngăn xếp/hàng đợi cùng lúc.
- Mẫu "loang từ biên" của [130. Surrounded Regions](#p0130).

### Ý tưởng và sơ đồ

Toàn cảnh lời giải:

```mermaid
flowchart TD
    P["Nguồn: hàng trên + cột trái"] --> PD["Leo lên: sang ô kề cao ≥ ô hiện tại<br/>đánh dấu pacific"]
    A["Nguồn: hàng dưới + cột phải"] --> AD["Leo lên tương tự<br/>đánh dấu atlantic"]
    PD --> I["Giao: ô có cả hai dấu"]
    AD --> I
    I --> R(["Danh sách [r, c]"])
```

Vì sao đảo chiều là đúng, trên một đường đi nhỏ:

```mermaid
flowchart LR
    S["Bờ biển (cao 1)"] -- "leo: 3 ≥ 1" --> M["Ô cao 3"]
    M -- "leo: 5 ≥ 3" --> T["Ô cao 5"]
    T -. "nước chảy ngược lại<br/>5 → 3 → 1 ra biển" .-> S
```

Ví dụ: ô ở giữa một "lòng chảo" (thấp hơn mọi hàng xóm) không leo tới được từ biên nào, nên nước ở đó không chảy ra đâu cả và không thuộc đáp án.

### Các bước giải

1. Tạo hai mảng đánh dấu `pacific`, `atlantic`.
2. DFS nhiều nguồn từ hàng 0 và cột 0, chỉ đi sang ô kề có độ cao `>=` ô hiện tại, đánh dấu `pacific`.
3. Làm tương tự từ hàng cuối và cột cuối cho `atlantic`.
4. Duyệt lưới, thu mọi `[r, c]` có cả hai dấu.

### Độ phức tạp

- **Thời gian:** O(mn), mỗi lượt tìm kiếm thăm mỗi ô tối đa một lần.
- **Bộ nhớ:** O(mn) cho hai mảng đánh dấu và ngăn xếp.

### Sau bài này bạn nên biết

- **Nhiều nguồn, ít đích → đảo chiều** và tìm kiếm từ đích; quan hệ cạnh cũng đảo theo (xuống dốc thành lên dốc).
- Điều kiện `>=` (không phải `>`): nước chảy được trên mặt phẳng bằng nhau.
- Kết hợp nhiều lượt tìm kiếm rồi lấy **giao/hợp** là kỹ thuật gọn cho các câu hỏi "thỏa cả hai điều kiện".
- DFS đệ quy trên lưới lớn có thể tràn ngăn xếp; dùng ngăn xếp tường minh hoặc BFS.

### Bài nâng cao gợi ý

- [130. Surrounded Regions](#p0130): loang từ biên để tìm vùng không bị bao kín.
- [542. 01 Matrix](#p0542): BFS nhiều nguồn từ mọi ô 0 để tính khoảng cách.
- [994. Rotting Oranges](#p0994): BFS nhiều nguồn theo thời gian.
- [407. Trapping Rain Water II](#p0407): cũng đi từ biên vào trong, nhưng cần heap để xét mực nước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0433"></a>433. Minimum Genetic Mutation

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-genetic-mutation/) · [Lời giải 4 ngôn ngữ](../../medium/0433-minimum-genetic-mutation/)

### Bài toán hỏi gì

Một gen là chuỗi 8 ký tự gồm A, C, G, T. Mỗi lần đột biến đổi đúng một ký tự, và mọi gen trung gian cũng như gen đích phải nằm trong một "ngân hàng" cho trước. Tìm số lần đột biến ít nhất để đi từ gen đầu tới gen đích, hoặc −1 nếu không thể.

### Cách nghĩ

- **Nhận diện mô hình:** coi mỗi gen là một đỉnh, nối hai gen khác nhau đúng một ký tự. "Số bước ít nhất" trên một đồ thị **không trọng số** là tín hiệu kinh điển của **BFS**.
- **Không cần dựng đồ thị:** từ một gen, chỉ có 8 vị trí × 3 ký tự thay thế = 24 hàng xóm tiềm năng. Sinh từng hàng xóm rồi tra trong tập hợp băm của ngân hàng là đủ. Cách này rẻ hơn so sánh từng cặp gen trong ngân hàng.
- **Đánh dấu đã thăm:** xóa gen khỏi tập ngay khi đưa vào hàng đợi. Vừa đánh dấu, vừa không cần thêm tập `visited`.
- **Vì sao không dùng DFS?** DFS tìm được một đường đi, nhưng không đảm bảo ngắn nhất nếu không duyệt hết. BFS đi theo từng lớp khoảng cách, lần đầu gặp đích chính là khoảng cách nhỏ nhất.
- Với tập dữ liệu lớn hơn có thể dùng **BFS hai chiều** (thẻ Bidirectional Search), nhưng ở đây ngân hàng nhỏ nên BFS một chiều là đủ.

### Kiến thức cần có trước

- BFS theo từng lớp với hàng đợi.
- Tập hợp băm để tra cứu O(1).
- Bài cùng khuôn mẫu nhưng lớn hơn: [127. Word Ladder](#p0127).

### Ý tưởng và sơ đồ

Ví dụ: đầu `AACCGGTT`, đích `AAACGGTA`, ngân hàng `{AACCGGTA, AACCGCTA, AAACGGTA}`:

```mermaid
flowchart LR
    S["AACCGGTT<br/>lớp 0"] -- "T→A ở vị trí 7" --> A["AACCGGTA<br/>lớp 1"]
    A -- "G→C ở vị trí 5" --> B["AACCGCTA<br/>lớp 2"]
    A -- "C→A ở vị trí 2" --> E(["AAACGGTA<br/>lớp 2: đích"])
```

Vòng lặp BFS theo lớp:

```mermaid
flowchart TD
    I["Hàng đợi = [đầu], steps = 0"] --> L{"Hàng đợi còn phần tử?"}
    L -- "Không" --> F(["Trả về −1"])
    L -- "Có" --> P["steps += 1<br/>xử lý cả lớp hiện tại"]
    P --> G["Sinh 24 biến thể của mỗi gen"]
    G --> Q{"Biến thể trong ngân hàng<br/>chưa thăm?"}
    Q -- "Là đích" --> R(["Trả về steps"])
    Q -- "Có, không phải đích" --> A["Xóa khỏi tập, cho vào hàng đợi"]
    A --> L
    Q -- "Không" --> L
```

### Các bước giải

1. Nếu đầu bằng đích, trả về 0. Nếu đích không có trong ngân hàng, trả về −1.
2. Đưa ngân hàng vào tập `unseen`; hàng đợi chứa gen đầu; `steps = 0`.
3. Mỗi vòng: tăng `steps`, xử lý hết các gen trong lớp hiện tại.
4. Với mỗi gen, thử đổi từng vị trí sang 3 ký tự còn lại; nếu biến thể có trong `unseen`: là đích thì trả `steps`, không thì xóa khỏi `unseen` và đưa vào hàng đợi.
5. Hàng đợi cạn mà chưa gặp đích: trả về −1.

### Độ phức tạp

- **Thời gian:** O(B · L · 4 · L) với B là kích thước ngân hàng, L = 8: mỗi gen được mở rộng một lần, mỗi biến thể tốn O(L) để tạo chuỗi.
- **Bộ nhớ:** O(B · L) cho tập hợp và hàng đợi.

### Sau bài này bạn nên biết

- "Biến đổi từng bước, ít bước nhất" → dựng **đồ thị ngầm** và chạy BFS.
- Sinh hàng xóm bằng cách thay từng ký tự thường rẻ hơn so sánh mọi cặp khi bảng chữ cái nhỏ.
- Bẫy: gen đầu **không** cần nằm trong ngân hàng, còn gen đích thì bắt buộc phải có.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): cùng ý tưởng với bảng chữ cái 26 ký tự và dữ liệu lớn hơn; nên thử BFS hai chiều.
- [752. Open the Lock](#p0752): BFS trên trạng thái 4 chữ số với các trạng thái cấm.
- [126. Word Ladder II](#p0126): không chỉ đếm bước mà phải liệt kê mọi đường ngắn nhất.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)
- [854. K-Similar Strings](#p0854) (Breadth-First Search, Hash Table, String)

---

## <a id="p0463"></a>463. Island Perimeter

**Độ khó:** Dễ · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/island-perimeter/) · [Lời giải 4 ngôn ngữ](../../easy/0463-island-perimeter/)

### Bài toán hỏi gì

Cho một lưới gồm ô nước (0) và ô đất (1), trong đó đất tạo thành đúng một hòn đảo liền nhau theo cạnh. Tính độ dài đường viền của hòn đảo.

### Cách nghĩ

- **Ngây thơ:** duyệt DFS/BFS từ một ô đất, với mỗi ô đếm xem có bao nhiêu cạnh giáp nước hoặc giáp mép lưới. Cách này đúng, nhưng thật ra không cần "đi" theo hòn đảo.
- **Câu hỏi đúng:** chu vi gồm những cạnh nào? Mỗi ô đất có 4 cạnh. Một cạnh **không** thuộc chu vi khi và chỉ khi hai bên của nó đều là đất.
- Vậy chu vi = `4 × (số ô đất) − 2 × (số cặp ô đất kề nhau)`. Mỗi cặp kề nhau "giấu" mất một cạnh của mỗi ô, nên trừ 2.
- Để không đếm một cặp hai lần, chỉ nhìn ô **phía trên** và ô **bên trái** của mỗi ô đất. Chỉ cần một lượt quét, không đệ quy, không mảng đánh dấu.
- Đề bảo đảm đảo không có "hồ" bên trong. Nếu có, công thức vẫn đếm cả các cạnh quanh hồ, vì đó cũng là cạnh giữa đất và nước.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều theo hàng và cột.
- Khái niệm ô kề cạnh (4 hướng) trong lưới, như ở bài [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Quyết định tại mỗi ô:

```mermaid
flowchart TD
    C["Xét ô (r, c)"] --> L{"Là đất?"}
    L -- "Không" --> N["Bỏ qua"]
    L -- "Có" --> P["chu vi += 4"]
    P --> U{"Ô phía trên là đất?"}
    U -- "Có" --> U2["chu vi -= 2"]
    U -- "Không" --> LE{"Ô bên trái là đất?"}
    U2 --> LE
    LE -- "Có" --> L2["chu vi -= 2"]
    LE -- "Không" --> NX["Sang ô tiếp theo"]
    L2 --> NX
```

Ví dụ một hàng đất dài 4 ô `[1, 1, 1, 1]`:

```mermaid
flowchart LR
    A["4 ô đất<br/>4 × 4 = 16"] --> B["3 cặp kề nhau<br/>3 × 2 = 6"]
    B --> C(["Chu vi = 16 − 6 = 10"])
```

Kiểm tra bằng mắt: hình chữ nhật 1 × 4 có chu vi `2 × (1 + 4) = 10`.

### Các bước giải

1. `perimeter = 0`.
2. Duyệt từng ô `(r, c)`. Nếu là đất, cộng 4.
3. Nếu `r > 0` và ô `(r − 1, c)` là đất, trừ 2.
4. Nếu `c > 0` và ô `(r, c − 1)` là đất, trừ 2.
5. Trả về `perimeter`.

### Độ phức tạp

- **Thời gian:** O(R × C), mỗi ô xem đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm theo đóng góp:** thay vì mô phỏng, hãy hỏi mỗi phần tử (ô, cạnh) đóng góp bao nhiêu vào kết quả rồi cộng lại.
- Kỹ thuật **chỉ nhìn về một phía** (trên và trái) để đếm mỗi cặp đúng một lần, tránh đếm đôi.
- Khi duyệt hàng xóm trong lưới, luôn kiểm tra biên (`r > 0`, `c > 0`) trước khi truy cập.
- DFS/BFS vẫn hữu ích khi có nhiều đảo hoặc cần biết đảo nào; ở đây đề bảo đảm chỉ có một đảo nên không cần.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): đếm số đảo, lúc này thật sự cần DFS/BFS hoặc union-find.
- [695. Max Area of Island](#p0695): tìm đảo có diện tích lớn nhất, cùng khung duyệt lưới.
- [827. Making A Large Island](#p0827): được đổi một ô nước thành đất; kết hợp gán nhãn đảo và tính đóng góp.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0488"></a>488. Zuma Game

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Stack, Breadth-First Search, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/zuma-game/) · [Lời giải 4 ngôn ngữ](../../hard/0488-zuma-game/)

### Bài toán hỏi gì

Có một hàng bi màu (tối đa 16 viên) và một nắm bi trên tay (tối đa 5 viên). Mỗi lượt chèn một viên từ tay vào bất kỳ vị trí nào của hàng; nhóm từ 3 viên cùng màu liền nhau trở lên sẽ biến mất, và việc biến mất có thể gây phản ứng dây chuyền. Tìm số lượt chèn ít nhất để xóa sạch hàng, hoặc -1 nếu không thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi viên trên tay ở mọi vị trí, đệ quy tiếp. Mỗi tầng có tới 17 × 5 nhánh, sâu 5 tầng: hàng tỷ trường hợp, và còn lặp lại cùng một trạng thái nhiều lần.
- **Mô hình hóa:** mỗi tình huống là một **trạng thái** `(hàng bi, các viên trên tay)`. Hỏi "ít lượt nhất" trên đồ thị trạng thái mà mỗi cạnh có giá 1: đó chính là **BFS**. Viên trên tay chỉ là một đa tập, nên **sắp xếp** chuỗi tay để hai cách cầm giống nhau cho cùng một khóa trong tập đã thăm.
- **Câu hỏi mở khóa:** *nước chèn nào thực sự khác nhau và có ích?* Ba luật cắt tỉa:
  1. Hai viên cùng màu trên tay cho cùng kết quả: chỉ thử một.
  2. Chèn viên màu X **ngay sau** một viên X giống hệt chèn **ngay trước** nó: chỉ xét vị trí đầu của một dãy cùng màu.
  3. Chỉ chèn khi viên đó **cùng màu với viên bên phải** (làm dài nhóm), hoặc chèn **vào giữa hai viên cùng màu khác màu nó** (tách cặp).
- Luật "tách cặp" nghe vô lý nhưng bắt buộc. Ví dụ `RRWWRRBBRR` với tay `WB`: phải tách một cặp `RR` để sau đó các mảnh rơi đúng thứ tự, đáp án là 2. Bỏ luật này thì thuật toán trả về -1 sai.
- **Xóa dây chuyền:** dùng ngăn xếp các cặp `(màu, số lượng)`. Khi màu mới khác đỉnh mà đỉnh có ≥ 3 viên, bỏ đỉnh đi (có thể lặp), rồi gộp hoặc đẩy màu mới.

### Kiến thức cần có trước

- BFS tìm đường ngắn nhất trên đồ thị không trọng số (xem [127. Word Ladder](#p0127)).
- Biểu diễn trạng thái bằng chuỗi để đưa vào tập băm.
- Ngăn xếp để xử lý các nhóm liền kề (xem [20. Valid Parentheses](07-ngan-xep.md#p0020)).

### Ý tưởng và sơ đồ

Lời giải 2 lượt cho hàng `WWRRBBWW` với tay `WRBRW`, lượt thứ hai gây phản ứng dây chuyền:

```mermaid
flowchart LR
    A["WWRRBBWW"] -- "chèn R cạnh RR" --> B["WW RRR BBWW"]
    B -- "RRR biến mất" --> C["WWBBWW"]
    C -- "chèn B cạnh BB" --> D["WW BBB WW"]
    D -- "BBB biến mất" --> E["WWWW"]
    E -- "dây chuyền: WWWW biến mất" --> F(["hàng rỗng sau 2 lượt"])
```

Quyết định cho một nước chèn viên `ball` vào vị trí `i`:

```mermaid
flowchart TD
    S["ball ở vị trí i"] --> Q1{"cùng màu viên tay trước đó?"}
    Q1 -- "Có" --> SKIP["Bỏ qua"]
    Q1 -- "Không" --> Q2{"viên bên trái cùng màu ball?"}
    Q2 -- "Có" --> SKIP
    Q2 -- "Không" --> Q3{"viên bên phải cùng màu ball?"}
    Q3 -- "Có" --> TRY["Chèn, xóa dây chuyền,<br/>đưa trạng thái mới vào hàng đợi"]
    Q3 -- "Không" --> Q4{"hai viên kề bên cùng màu<br/>và khác màu ball?"}
    Q4 -- "Có" --> TRY
    Q4 -- "Không" --> SKIP
```

### Các bước giải

1. Sắp xếp chuỗi tay; đưa `(hàng, tay, 0)` vào hàng đợi và tập đã thăm.
2. Lấy một trạng thái ra. Với mỗi vị trí `i` và mỗi viên trên tay qua được ba luật cắt tỉa: tạo hàng mới, xóa dây chuyền, bỏ viên đó khỏi tay.
3. Nếu hàng mới rỗng, trả về `bước + 1`.
4. Nếu `(hàng mới, tay mới)` chưa thăm, đánh dấu và đưa vào hàng đợi với `bước + 1`.
5. Hàng đợi cạn: trả về -1.

### Độ phức tạp

- **Thời gian:** tỉ lệ với số trạng thái đạt được (hàng tối đa 21 viên, tay tối đa 5 viên), mỗi trạng thái mở rộng trong O((|hàng| + 1) · |tay| · |hàng|). Nhờ cắt tỉa, con số thực tế nhỏ.
- **Bộ nhớ:** tỉ lệ với số trạng thái đã thăm.

### Sau bài này bạn nên biết

- Bài "ít bước nhất" với không gian trạng thái nhỏ: **BFS + tập đã thăm** trên biểu diễn chuẩn hóa (ở đây là tay đã sắp xếp).
- Cắt tỉa phải **giữ đúng đáp án**: một luật cắt quá tay (bỏ nước "tách cặp") khiến lời giải sai trên các ca khó. Hãy kiểm tra luật cắt bằng cách so với vét cạn trên dữ liệu nhỏ.
- Ngăn xếp `(giá trị, số lượng)` là công cụ chuẩn cho các bài xóa nhóm liền kề có dây chuyền.

### Bài nâng cao gợi ý

- [1209. Remove All Adjacent Duplicates in String II](07-ngan-xep.md#p1209): ngăn xếp `(ký tự, số lượng)` để xóa nhóm `k` ký tự liền nhau.
- [773. Sliding Puzzle](#p0773): BFS trên trạng thái bàn cờ mã hóa thành chuỗi.
- [546. Remove Boxes](10-quy-hoach-dong.md#p0546): bài xóa nhóm cùng màu khó hơn, giải bằng DP trên đoạn có thêm chiều.

### Bài liên quan (cùng tag)

- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Memoization, Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, Stack, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Dynamic Programming, Memoization, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Dynamic Programming, Memoization, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Memoization, String)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Dynamic Programming, Memoization)

---

## <a id="p0542"></a>542. 01 Matrix

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/01-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0542-01-matrix/)

### Bài toán hỏi gì

Cho một lưới gồm các ô 0 và 1 (có ít nhất một ô 0). Trả về lưới cùng kích thước, trong đó mỗi ô ghi số bước đi lên/xuống/trái/phải ít nhất để đến ô 0 gần nhất.

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô 1 chạy một BFS riêng để tìm ô 0 gần nhất. Mỗi BFS có thể duyệt cả lưới, tổng cộng O((m·n)²), quá chậm với lưới 10^4 ô.
- **Đảo chiều câu hỏi:** thay vì mỗi ô 1 đi **tìm** ô 0, hãy để **mọi ô 0 cùng lan ra một lúc**, như nhiều viên đá ném xuống mặt nước cùng lúc. Gợn sóng nào chạm một ô trước thì gợn đó đến từ ô 0 gần nhất.
- Đó là **BFS nhiều nguồn (multi-source BFS)**: cho tất cả ô 0 vào hàng đợi với khoảng cách 0 rồi chạy một BFS duy nhất. BFS xử lý các ô theo thứ tự khoảng cách tăng dần, nên lần **đầu tiên** một ô được chạm tới, khoảng cách của nó đã là nhỏ nhất và không bao giờ phải sửa.
- Tương đương về mặt lý thuyết: thêm một "siêu nguồn" ảo nối với mọi ô 0, rồi BFS từ siêu nguồn đó.
- Cách khác là DP hai lượt quét (trên-trái rồi dưới-phải), cũng O(m·n); BFS dễ hình dung hơn.

### Kiến thức cần có trước

- BFS trên lưới và lý do BFS cho đường đi ngắn nhất khi mọi cạnh có trọng số 1.
- Duyệt bốn hướng lân cận và kiểm tra biên lưới.
- Đánh dấu ô đã thăm (ở đây dùng `-1` nghĩa là chưa có khoảng cách).

### Ý tưởng và sơ đồ

Lưới `[[0,0,0],[0,1,0],[1,1,1]]`. Các ô 0 là nguồn ở "lớp 0"; sóng lan ra theo từng lớp:

```mermaid
flowchart LR
    L0["Lớp 0<br/>năm ô 0"] --> L1["Lớp 1<br/>(1,1), (2,0), (2,2)<br/>đều kề một ô 0"]
    L1 --> L2["Lớp 2<br/>(2,1)<br/>chỉ kề các ô lớp 1"]
    L2 --> R(["Kết quả<br/>0 0 0 / 0 1 0 / 1 2 1"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    I["Mọi ô 0 vào hàng đợi, dist = 0<br/>ô 1: dist = -1"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Không" --> P["Lấy ô (r, c)"]
    P --> N["Với mỗi ô kề trong lưới"]
    N --> V{"dist = -1?"}
    V -- "Có" --> S["dist = dist(r, c) + 1<br/>đưa vào hàng đợi"]
    V -- "Không" --> N
    S --> Q
    Q -- "Có" --> R(["Trả về dist"])
```

### Các bước giải

1. Tạo `dist`: ô 0 nhận 0 và vào hàng đợi; ô 1 nhận `-1`.
2. Lấy từng ô ra khỏi hàng đợi; với mỗi ô kề nằm trong lưới và có `dist = -1`, gán `dist = dist hiện tại + 1` rồi đưa vào hàng đợi.
3. Khi hàng đợi rỗng, trả về `dist`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô vào hàng đợi và được mở rộng đúng một lần.
- **Bộ nhớ:** O(m·n) cho lưới kết quả và hàng đợi.

### Sau bài này bạn nên biết

- "Khoảng cách đến nguồn gần nhất trong nhiều nguồn" → **BFS nhiều nguồn**, khởi tạo hàng đợi bằng tất cả nguồn.
- Đảo chiều câu hỏi (từ đích lan ra thay vì từ từng điểm đi tìm) thường biến O(N²) thành O(N).
- Trong BFS với cạnh trọng số 1, lần chạm đầu tiên là khoảng cách cuối cùng: đánh dấu ngay khi **đưa vào** hàng đợi, không đợi lúc lấy ra.
- Dùng chính mảng kết quả để đánh dấu đã thăm, đỡ tốn một mảng riêng.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](#p0994): BFS nhiều nguồn, đếm số lớp cần để lan hết lưới.
- [1162. As Far from Land as Possible](#p1162): cùng kỹ thuật, nhưng tìm ô xa đất liền nhất.
- [934. Shortest Bridge](#p0934): tìm một hòn đảo bằng DFS rồi BFS nhiều nguồn từ cả hòn đảo đó.
- [200. Number of Islands](#p0200): luyện duyệt lưới bốn hướng ở dạng cơ bản.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [773. Sliding Puzzle](#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [1162. As Far from Land as Possible](#p1162) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2556. Disconnect Path in a Binary Matrix by at Most One Flip](10-quy-hoach-dong.md#p2556) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2617. Minimum Number of Visited Cells in a Grid](#p2617) (Array, Breadth-First Search, Dynamic Programming, Matrix)

---

## <a id="p0547"></a>547. Number of Provinces

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-provinces/) · [Lời giải 4 ngôn ngữ](../../medium/0547-number-of-provinces/)

### Bài toán hỏi gì

Có `n` thành phố, cho bằng một ma trận kề đối xứng (ô `[i][j] = 1` nghĩa là hai thành phố nối trực tiếp). Các thành phố nối với nhau trực tiếp hoặc qua thành phố khác tạo thành một tỉnh. Đếm số tỉnh, tức số **thành phần liên thông** của đồ thị.

### Cách nghĩ

- Bài này không cần "mẹo": chỉ cần **nhận ra** nó là bài đếm thành phần liên thông, được ngụy trang bằng ngôn ngữ thành phố và tỉnh. Nhận dạng đúng mô hình là kỹ năng chính.
- Có hai công cụ chuẩn:
  - **DFS/BFS:** với mỗi thành phố chưa thăm, mở một lượt tìm kiếm và đánh dấu cả vùng; số lượt bắt đầu chính là số tỉnh.
  - **Union-Find (tập hợp rời nhau):** ban đầu mỗi thành phố là một nhóm, có `n` nhóm. Mỗi cạnh `(i, j)` gộp nhóm của `i` và `j`; lần gộp nào thực sự nối hai nhóm khác nhau thì số nhóm giảm 1. Cạnh nằm trong cùng nhóm không đổi gì.
- Lời giải dùng Union-Find vì nó tách biệt gọn "đọc cạnh" và "theo dõi nhóm", và là nền cho các bài cạnh đến dần (online).
- Ma trận đối xứng và đường chéo luôn bằng 1, nên chỉ đọc nửa trên (`j > i`).

### Kiến thức cần có trước

- Đồ thị, ma trận kề, thành phần liên thông.
- DFS/BFS trên đồ thị ([200. Number of Islands](#p0200) cho dạng lưới).
- Union-Find với `find` có nén đường đi (path compression / path halving).

### Ý tưởng và sơ đồ

Ma trận `[[1,1,0],[1,1,0],[0,0,1]]`: chỉ có một cạnh `0–1`, thành phố 2 đứng riêng.

```mermaid
flowchart LR
    S["3 nhóm<br/>{0} {1} {2}"] -- "cạnh 0–1: gộp" --> A["2 nhóm<br/>{0,1} {2}"]
    A -- "hết cạnh" --> R(["Đáp án: 2"])
```

Xử lý mỗi cạnh trong Union-Find:

```mermaid
flowchart TD
    E["Cạnh (i, j) với j > i"] --> F["a = find(i), b = find(j)"]
    F --> Q{"a ≠ b?"}
    Q -- "Có: hai nhóm khác nhau" --> U["parent[a] = b<br/>số tỉnh giảm 1"]
    Q -- "Không: đã cùng nhóm" --> K["Bỏ qua"]
```

`find` đi theo con trỏ `parent` lên gốc; path halving cho mỗi nút trỏ thẳng lên ông của nó trên đường đi, giúp cây luôn nông.

### Các bước giải

1. `parent[i] = i` cho mọi thành phố; `provinces = n`.
2. Với mỗi cặp `i < j` có `isConnected[i][j] = 1`: tìm gốc hai bên; nếu khác nhau thì nối và giảm `provinces`.
3. Trả về `provinces`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n)), đọc nửa ma trận, mỗi `find` gần như hằng số.
- **Bộ nhớ:** O(n) cho mảng `parent`.

### Sau bài này bạn nên biết

- "Nhóm", "vùng", "liên minh", "tỉnh"... thường là cách nói khác của **thành phần liên thông**.
- Mẹo đếm của Union-Find: bắt đầu từ `n` và trừ 1 mỗi lần gộp thành công.
- Ma trận kề có O(n²) ô nên đọc nó đã tốn O(n²); không có cách nào nhanh hơn với dạng đầu vào này.
- DFS đệ quy trên đồ thị lớn có thể tràn ngăn xếp; Union-Find không gặp vấn đề đó.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh đầu tiên tạo chu trình.
- [721. Accounts Merge](#p0721): gộp tài khoản qua email chung, Union-Find trên chuỗi.
- [1319. Number of Operations to Make Network Connected](#p1319): đếm thành phần rồi suy ra số dây cần nối lại.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): Union-Find (hoặc bảng băm) để gom các số liên tiếp.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0675"></a>675. Cut Off Trees for Golf Event

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/cut-off-trees-for-golf-event/) · [Lời giải 4 ngôn ngữ](../../hard/0675-cut-off-trees-for-golf-event/)

### Bài toán hỏi gì

Một khu rừng dạng lưới: ô `0` không đi được, ô `1` là đất trống, ô lớn hơn 1 là cây với chiều cao tương ứng. Xuất phát ở góc trên trái, đi theo 4 hướng, phải chặt các cây theo thứ tự chiều cao **tăng dần**. Hỏi tổng số bước đi ít nhất, hoặc `-1` nếu có cây không tới được.

### Cách nghĩ

- **Cảm giác ban đầu:** bài nghe giống "đi qua nhiều điểm với chi phí nhỏ nhất", một bài toán tổ hợp khó. Nhưng hãy đọc lại: **thứ tự chặt đã bị ép buộc** (cây thấp trước, cây cao sau). Không còn gì để chọn về thứ tự cả.
- Vậy hành trình tách thành các chặng: góc xuất phát → cây thấp nhất → cây thấp thứ hai → ... Tổng bước ít nhất bằng **tổng đường đi ngắn nhất của từng chặng**.
- Các chặng có độc lập với nhau không? Có: chặt cây chỉ biến ô cây thành ô `1`, mà ô cây vốn đã đi qua được. Lưới "đi được hay không" **không đổi** suốt hành trình, nên đường ngắn nhất của chặng này không bị chặng trước ảnh hưởng.
- Đường đi ngắn nhất trên lưới không trọng số là việc của **BFS**. Một chặng mà BFS không tới đích thì cả bài vô nghiệm.
- Nhãn "Heap" trong đề chỉ là một cách lấy cây theo thứ tự chiều cao; sắp xếp một lần là đủ.

### Kiến thức cần có trước

- BFS trên lưới để tìm số bước ít nhất ([200. Number of Islands](#p0200) cho cách duyệt lưới, [542. 01 Matrix](#p0542) cho BFS khoảng cách).
- Sắp xếp các bộ `(chiều cao, hàng, cột)`.
- Nhận ra khi nào bài toán "nhiều điểm" thật ra chỉ là chuỗi bài "hai điểm".

### Ý tưởng và sơ đồ

Với lưới `[[1,2,3],[0,0,4],[7,6,5]]`, thứ tự cây là 2, 3, 4, 5, 6, 7:

```mermaid
flowchart LR
    S["(0,0) xuất phát"] -- "1 bước" --> T2["cây 2 tại (0,1)"]
    T2 -- "1" --> T3["cây 3 tại (0,2)"]
    T3 -- "1" --> T4["cây 4 tại (1,2)"]
    T4 -- "1" --> T5["cây 5 tại (2,2)"]
    T5 -- "1" --> T6["cây 6 tại (2,1)"]
    T6 -- "1" --> T7["cây 7 tại (2,0)"]
    T7 --> R(["Tổng 6 bước"])
```

Khung tổng quát của lời giải:

```mermaid
flowchart TD
    A["Gom các ô có chiều cao > 1<br/>sắp xếp tăng dần"] --> B["Vị trí hiện tại = (0,0)"]
    B --> C["Lấy cây kế tiếp"]
    C --> D["BFS từ vị trí hiện tại tới cây<br/>tránh ô 0"]
    D --> Q{"Tới được?"}
    Q -- "Không" --> F(["Trả về -1"])
    Q -- "Có, d bước" --> G["total += d<br/>vị trí hiện tại = cây đó"]
    G --> H{"Còn cây?"}
    H -- "Còn" --> C
    H -- "Hết" --> OK(["Trả về total"])
```

### Các bước giải

1. Gom mọi ô có giá trị lớn hơn 1 thành bộ `(chiều cao, hàng, cột)` và sắp xếp.
2. Đặt vị trí hiện tại là `(0, 0)`, `total = 0`.
3. Với mỗi cây theo thứ tự: chạy BFS từ vị trí hiện tại tới cây, không đi vào ô `0`. Nếu trùng vị trí thì khoảng cách là 0.
4. Nếu BFS thất bại, trả về `-1`; ngược lại cộng khoảng cách và chuyển vị trí hiện tại sang cây đó.
5. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(T · R · C) với T cây trên lưới R × C: mỗi cây một lần BFS. Với lưới 50 × 50 là vài triệu thao tác.
- **Bộ nhớ:** O(R · C) cho hàng đợi và mảng đánh dấu của BFS.

### Sau bài này bạn nên biết

- Trước khi nghĩ tới tổ hợp, hãy kiểm tra xem **thứ tự có bị ép buộc không**. Nếu có, bài toán nhiều điểm tách thành nhiều bài hai điểm độc lập.
- Kiểm tra tính độc lập giữa các chặng: nếu hành động ở chặng trước làm thay đổi bản đồ theo cách ảnh hưởng chặng sau, cách tách này sai.
- BFS trên lưới: đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh thêm trùng.
- Đừng quên trường hợp ô xuất phát đã là cây thấp nhất (khoảng cách 0) và lưới không có cây nào (đáp án 0).

### Bài nâng cao gợi ý

- [542. 01 Matrix](#p0542): BFS nhiều nguồn trên lưới, nền tảng về khoảng cách trên ô vuông.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (vị trí, số lần phá chướng ngại).
- [864. Shortest Path to Get All Keys](#p0864): phải thu nhiều đích nhưng thứ tự **không** bị ép, nên cần BFS trên (vị trí, tập chìa khóa).
- [127. Word Ladder](#p0127): BFS tìm đường ngắn nhất trên đồ thị ẩn.

### Bài liên quan (cùng tag)

- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1263. Minimum Moves to Move a Box to Their Target Location](#p1263) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1631. Path With Minimum Effort](#p1631) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [2146. K Highest Ranked Items Within a Price Range](#p2146) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)

---

## <a id="p0684"></a>684. Redundant Connection

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/redundant-connection/) · [Lời giải 4 ngôn ngữ](../../medium/0684-redundant-connection/)

### Bài toán hỏi gì

Một cây có `n` đỉnh đánh số `1..n` bị thêm vào **một** cạnh thừa, nên đồ thị vô hướng (cho dưới dạng danh sách cạnh) có đúng một chu trình. Tìm một cạnh mà khi bỏ đi đồ thị trở lại thành cây; nếu có nhiều đáp án, chọn cạnh xuất hiện **sau cùng** trong danh sách.

### Cách nghĩ

- **Ngây thơ:** thử bỏ từng cạnh từ cuối danh sách lên, mỗi lần kiểm tra phần còn lại có liên thông và không chu trình (DFS O(n)). Tổng O(n²).
- **Đổi góc nhìn:** thêm các cạnh **lần lượt theo thứ tự** vào một đồ thị rỗng. Một cạnh `(u, v)` tạo chu trình đúng khi `u` và `v` **đã liên thông** trước khi thêm nó.
- Câu hỏi "hai đỉnh đã cùng thành phần liên thông chưa?" trong khi các thành phần chỉ có gộp lại, chính là sở trường của **Union-Find (DSU)**: gần như O(1) mỗi thao tác.
- Vì sao cạnh **đầu tiên** đóng chu trình lại là cạnh xuất hiện **sau cùng** trong số các cạnh của chu trình? Đồ thị chỉ có một chu trình. Khi thêm các cạnh theo thứ tự, chu trình chỉ khép lại lúc cạnh cuối cùng của nó được thêm. Mọi cạnh chu trình khác đứng trước, và bỏ cạnh này thì phần còn lại (n - 1 cạnh, không chu trình) là một cây. Đó đúng là đáp án đề yêu cầu.

### Kiến thức cần có trước

- Cây có `n` đỉnh thì có `n - 1` cạnh, liên thông và không chu trình.
- Union-Find: `find` với nén đường (hoặc chia đôi đường), `union` gộp hai gốc.
- Bài đếm thành phần liên thông ([547. Number of Provinces](#p0547)) để làm quen DSU.

### Ý tưởng và sơ đồ

Với cạnh `[[1,2], [2,3], [3,4], [1,4], [1,5]]`:

```mermaid
flowchart LR
    A["[1,2]: khác gốc<br/>gộp {1,2}"] --> B["[2,3]: khác gốc<br/>gộp {1,2,3}"]
    B --> C["[3,4]: khác gốc<br/>gộp {1,2,3,4}"]
    C --> D["[1,4]: cùng gốc!<br/>đóng chu trình"]
    D --> R(["Trả về [1, 4]"])
```

Đồ thị tương ứng, cạnh thừa là cạnh nối 1 và 4:

```mermaid
flowchart LR
    N1(("1")) --- N2(("2"))
    N2 --- N3(("3"))
    N3 --- N4(("4"))
    N1 -. "cạnh thừa" .- N4
    N1 --- N5(("5"))
```

### Các bước giải

1. Khởi tạo `parent[x] = x` cho `x` từ 0 tới n.
2. Duyệt các cạnh `(u, v)` theo thứ tự; tìm gốc `ru = find(u)`, `rv = find(v)`.
3. Nếu `ru == rv`, trả về `[u, v]`.
4. Ngược lại gộp: `parent[ru] = rv`.

### Độ phức tạp

- **Thời gian:** O(n · α(n)), gần như tuyến tính (α là hàm Ackermann ngược). Chỉ dùng nén đường cũng đủ nhanh trong thực tế.
- **Bộ nhớ:** O(n) cho mảng `parent`.

### Sau bài này bạn nên biết

- **Phát hiện chu trình trong đồ thị vô hướng** khi thêm cạnh dần: cạnh nối hai đỉnh đã cùng thành phần là cạnh tạo chu trình. Đây cũng là cốt lõi của thuật toán Kruskal.
- Thứ tự duyệt có thể tự động thỏa yêu cầu "chọn đáp án xuất hiện sau cùng"; hãy lập luận xem vì sao.
- Union-Find chỉ hợp với đồ thị **vô hướng** và thao tác **gộp**; với đồ thị có hướng (bài 685) cần xét thêm bậc vào.
- Đỉnh đánh số từ 1, nên mảng `parent` cần kích thước `n + 1`.

### Bài nâng cao gợi ý

- [685. Redundant Connection II](#p0685): phiên bản đồ thị có hướng, phải xử lý đỉnh có hai cha.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông bằng DSU hoặc DFS.
- [721. Accounts Merge](#p0721): gộp tài khoản theo email chung, ứng dụng DSU trên chuỗi.
- [1584. Min Cost to Connect All Points](#p1584): cây khung nhỏ nhất bằng Kruskal, dùng đúng phép kiểm tra chu trình này.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0685"></a>685. Redundant Connection II

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/redundant-connection-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0685-redundant-connection-ii/)

### Bài toán hỏi gì

Một cây có gốc (mỗi nút trừ gốc có đúng một cha, mọi cạnh hướng từ cha xuống con) bị thêm vào **một cạnh có hướng** thừa. Hãy tìm một cạnh mà khi bỏ đi, đồ thị trở lại thành cây có gốc; nếu có nhiều cạnh như vậy thì chọn cạnh xuất hiện **sau cùng** trong danh sách.

### Cách nghĩ

- **Ngây thơ:** thử bỏ từng cạnh (từ cuối lên), mỗi lần kiểm tra phần còn lại có phải cây có gốc không. Mỗi lần kiểm tra O(n), tổng O(n²). Chạy được với n ≤ 1000, nhưng không cho ta hiểu cấu trúc bài.
- **Câu hỏi then chốt:** cạnh thừa phá cây theo những cách nào? Thêm cạnh `u → v` vào cây chỉ có thể gây ra hai "triệu chứng":
  1. **Một nút có hai cha** (nếu `v` không phải gốc ban đầu).
  2. **Một chu trình có hướng** (nếu `v` là tổ tiên của `u`, kể cả khi `v` là gốc).
  Có thể xảy ra cả hai cùng lúc.
- Từ đó chia ba trường hợp:
  - **Chỉ có chu trình, không nút nào hai cha:** cạnh thừa trỏ vào gốc. Bỏ bất kỳ cạnh nào trên chu trình đều được, đề bảo chọn cạnh cuối, chính là cạnh **khép chu trình** khi ta thêm lần lượt vào union-find.
  - **Có nút hai cha, không chu trình:** một trong hai cạnh vào nút đó là thừa, cả hai đều bỏ được, chọn cạnh **sau**.
  - **Có cả hai:** chỉ một trong hai cạnh vào nút đó nằm trên chu trình, phải bỏ đúng cạnh ấy.
- Mẹo gộp ba trường hợp: tạm **bỏ cạnh sau** (`second`) rồi chạy union-find. Nếu vẫn còn chu trình thì bỏ `second` là sai, đáp án là cạnh trước (`first`); nếu không có `first` thì đáp án là cạnh khép chu trình. Nếu không còn chu trình thì `second` chính là đáp án.
- Vì sao union-find (vốn làm việc với đồ thị **vô hướng**) đủ dùng ở đây? Khi đã bỏ `second`, mỗi nút có tối đa một cạnh đi vào. Một vòng k nút, k cạnh mà mỗi nút nhận tối đa một cạnh thì mỗi nút nhận **đúng** một cạnh của vòng, nên vòng đó chắc chắn là chu trình có hướng. Vậy chỉ cần hỏi "hai đầu cạnh đã cùng tập chưa".

### Kiến thức cần có trước

- Cây có gốc: mỗi nút một cha, không chu trình, n nút thì n - 1 cạnh.
- Union-find (disjoint set) với nén đường đi.
- Bài nền: [684. Redundant Connection](#p0684), bản vô hướng của bài này.

### Ý tưởng và sơ đồ

Quyết định cuối cùng chỉ dựa vào hai thông tin: có nút hai cha không, và sau khi tạm bỏ `second` thì còn chu trình không.

```mermaid
flowchart TD
    S["Quét cạnh, ghi cha của từng nút"] --> Q1{"Có nút hai cha?"}
    Q1 -- "Có" --> C["first = cạnh cũ, second = cạnh mới"]
    Q1 -- "Không" --> U["Union-find trên mọi cạnh"]
    C --> U2["Union-find, bỏ qua second"]
    U --> R1(["Trả về cạnh khép chu trình"])
    U2 --> Q2{"Gặp chu trình?"}
    Q2 -- "Có" --> R2(["Trả về first"])
    Q2 -- "Không" --> R3(["Trả về second"])
```

Ví dụ `[[2,1],[3,1],[4,2],[1,4]]`: nút 1 có hai cha (2 và 3), `first = [2,1]`, `second = [3,1]`. Bỏ `second`, các cạnh còn lại `2→1, 4→2, 1→4` tạo vòng, nên `first` mới là cạnh nằm trên vòng.

```mermaid
flowchart LR
    N3["3"] -. "second (tạm bỏ)" .-> N1["1"]
    N2["2"] -- "first" --> N1
    N1 --> N4["4"]
    N4 --> N2
```

Bỏ `[2,1]` thì còn `3 → 1 → 4 → 2`, một cây có gốc 3. Nếu bỏ `[3,1]` thì vòng `1 → 4 → 2 → 1` vẫn còn.

### Các bước giải

1. Duyệt cạnh, lưu `parent[v]`. Gặp `v` đã có cha thì đặt `first = [parent[v], v]`, `second = [u, v]`.
2. Khởi tạo union-find cho n nút.
3. Duyệt lại các cạnh, bỏ qua `second`. Với cạnh `u → v`: nếu `find(u) == find(v)` thì trả về `first` (nếu có) hoặc chính cạnh này; ngược lại gộp hai tập.
4. Không gặp chu trình thì trả về `second`.

### Độ phức tạp

- **Thời gian:** O(n · α(n)), gần như tuyến tính: hai lượt quét, mỗi thao tác union-find gần O(1).
- **Bộ nhớ:** O(n) cho mảng cha và mảng union-find.

### Sau bài này bạn nên biết

- Trước khi viết thuật toán, hãy **liệt kê các cách cấu trúc bị phá** (ở đây: hai cha, chu trình). Mỗi triệu chứng gợi ra một ứng viên.
- Kỹ thuật **"tạm bỏ một ứng viên rồi kiểm tra"** giúp phân biệt hai ứng viên chỉ với một lượt union-find.
- Union-find là công cụ chuẩn để phát hiện cạnh khép chu trình khi thêm cạnh lần lượt.
- Cạm bẫy: quên trường hợp cạnh thừa trỏ vào gốc (không có nút hai cha) hoặc trường hợp hai triệu chứng xảy ra cùng lúc.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): bản vô hướng, chỉ cần union-find tìm cạnh khép chu trình.
- [547. Number of Provinces](#p0547): luyện union-find cơ bản, đếm số thành phần liên thông.
- [207. Course Schedule](#p0207): phát hiện chu trình trong đồ thị có hướng bằng sắp xếp tô-pô.
- [802. Find Eventual Safe States](#p0802): tìm các nút không dẫn tới chu trình trong đồ thị có hướng.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0690"></a>690. Employee Importance

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/employee-importance/) · [Lời giải 4 ngôn ngữ](../../medium/0690-employee-importance/)

### Bài toán hỏi gì

Mỗi nhân viên có mã số, một điểm "tầm quan trọng" và danh sách mã số của các cấp dưới trực tiếp. Cho một mã số, hãy tính tổng điểm của nhân viên đó cộng với mọi người nằm dưới họ trong chuỗi báo cáo, ở bất kỳ độ sâu nào.

### Cách nghĩ

- **Nhận diện cấu trúc:** mỗi người có tối đa một quản lý trực tiếp, nên quan hệ báo cáo tạo thành một **cây** (hay một rừng). Câu hỏi "tổng của người này và mọi cấp dưới" chính là **tổng trên cây con** gốc tại mã số đã cho.
- **Chỗ vướng thật sự:** dữ liệu đến dưới dạng một danh sách phẳng, còn danh sách cấp dưới chỉ chứa mã số chứ không phải con trỏ. Nếu mỗi lần gặp một mã số lại quét cả danh sách để tìm nhân viên, tổng chi phí thành O(n²).
- **Câu hỏi mở khóa:** *làm sao đi từ mã số tới đối tượng trong O(1)?* Dựng trước một **bảng băm** `mã số → nhân viên`. Sau đó bài toán chỉ còn là một lần duyệt cây chuẩn.
- **DFS hay BFS?** Thứ tự không ảnh hưởng tới tổng, nên cách nào cũng được. Ở đây dùng DFS với ngăn xếp tường minh để khỏi lo giới hạn đệ quy khi chuỗi báo cáo rất sâu.
- Vì là cây, mỗi người được thăm đúng một lần, không cần tập `visited`. Nếu đề cho phép một người có nhiều quản lý (đồ thị có hướng không chu trình), ta phải thêm `visited` để không cộng trùng.

### Kiến thức cần có trước

- Duyệt cây bằng DFS hoặc BFS, ví dụ [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102).
- Bảng băm để tra nhanh theo khóa, như [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Dùng ngăn xếp tường minh thay cho đệ quy, như trong [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094).

### Ý tưởng và sơ đồ

Lấy ví dụ: nhân viên 1 (điểm 5) quản lý 2 và 3; nhân viên 2 (điểm 3) quản lý 4; nhân viên 3 (điểm 3); nhân viên 4 (điểm 1). Hỏi tổng cho mã số 1:

```mermaid
flowchart TD
    E1["1: điểm 5"] --> E2["2: điểm 3"]
    E1 --> E3["3: điểm 3"]
    E2 --> E4["4: điểm 1"]
```

Vết chạy của DFS với ngăn xếp (bảng băm đã dựng sẵn):

```mermaid
flowchart LR
    S0["stack = [1]<br/>total = 0"] --> S1["lấy 1: total = 5<br/>đẩy 2, 3 → stack = [2, 3]"]
    S1 --> S2["lấy 3: total = 8<br/>stack = [2]"]
    S2 --> S3["lấy 2: total = 11<br/>đẩy 4 → stack = [4]"]
    S3 --> S4["lấy 4: total = 12<br/>stack = []"]
    S4 --> R(["trả về 12"])
```

Nếu hỏi mã số 2 thì chỉ duyệt cây con {2, 4}, ra 4. Điểm có thể âm, nên không được "cắt tỉa" nhánh nào: phải cộng đủ cả cây con.

### Các bước giải

1. Dựng `byId`: bảng băm từ `id` tới đối tượng nhân viên.
2. Đặt `total = 0` và ngăn xếp chứa mã số ban đầu.
3. Lặp khi ngăn xếp chưa rỗng: lấy một mã số, cộng `importance` của nhân viên đó vào `total`, đẩy mọi cấp dưới của họ vào ngăn xếp.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n): dựng bảng băm O(n), mỗi nhân viên được thăm nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho bảng băm và ngăn xếp.

### Sau bài này bạn nên biết

- Khi đề cho **danh sách phẳng + tham chiếu bằng mã số**, bước đầu tiên gần như luôn là dựng bảng băm `id → đối tượng` (hoặc danh sách kề).
- "Tổng/đếm/max trên mọi cấp dưới" là **gộp trên cây con**: một lần DFS hoặc BFS là đủ.
- Cây thì không cần `visited`; đồ thị tổng quát thì cần, nếu không sẽ cộng trùng hoặc lặp vô hạn.
- Ưu tiên ngăn xếp tường minh khi độ sâu có thể lớn, để tránh tràn ngăn xếp đệ quy.

### Bài nâng cao gợi ý

- [1376. Time Needed to Inform All Employees](#p1376): cùng cây quản lý, nhưng tìm đường đi dài nhất từ gốc thay vì tổng.
- [559. Maximum Depth of N-ary Tree](13-cay-nhi-phan.md#p0559): duyệt cây nhiều con, cùng khuôn DFS/BFS.
- [133. Clone Graph](#p0133): Clone Graph, duyệt đồ thị cần `visited`, đối lập với trường hợp cây ở đây.
- [207. Course Schedule](#p0207): khi quan hệ phụ thuộc là đồ thị có hướng tổng quát, cần thêm phát hiện chu trình.

### Bài liên quan (cùng tag)

- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [863. All Nodes Distance K in Binary Tree](13-cay-nhi-phan.md#p0863) (Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p0695"></a>695. Max Area of Island

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/max-area-of-island/) · [Lời giải 4 ngôn ngữ](../../medium/0695-max-area-of-island/)

### Bài toán hỏi gì

Cho một lưới gồm 0 (nước) và 1 (đất). Một hòn đảo là nhóm ô đất nối với nhau theo bốn hướng trên, dưới, trái, phải. Trả về diện tích (số ô) của hòn đảo lớn nhất, hoặc 0 nếu không có đất.

### Cách nghĩ

- Đây là bài **đếm thành phần liên thông** trên lưới, chỉ khác là thay vì đếm số đảo, ta đo **kích thước** từng đảo.
- **Mô hình hóa:** mỗi ô đất là một đỉnh, hai ô đất kề nhau có cạnh. Một hòn đảo là một thành phần liên thông.
- **Cách làm:** quét lưới; mỗi khi gặp ô đất chưa thăm, ta đã tìm được một đảo mới. "Loang" (flood fill) từ ô đó bằng DFS hoặc BFS để thăm toàn bộ đảo, vừa loang vừa đếm.
- **Đánh dấu đã thăm:** cách tiết kiệm nhất là "nhấn chìm" ô (đặt về 0) ngay khi đưa vào ngăn xếp. Đánh dấu **lúc đẩy vào** chứ không phải lúc lấy ra, để một ô không bị đẩy hai lần qua hai hàng xóm khác nhau.
- **Đệ quy hay ngăn xếp?** Đảo có thể rộng 2500 ô; DFS đệ quy có thể sâu tới mức đó, dễ tràn ngăn xếp trong Python. Dùng ngăn xếp tường minh là an toàn.
- Union-find cũng giải được (gộp ô kề nhau, theo dõi kích thước tập), nhưng flood fill đơn giản hơn khi lưới không thay đổi.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng và kiểm tra biên.
- DFS/BFS bằng ngăn xếp hoặc hàng đợi.
- Bài nền: [200. Number of Islands](#p0200) (đếm số đảo).

### Ý tưởng và sơ đồ

Lưới nhỏ:

```mermaid
flowchart LR
    subgraph G["Lưới 3 x 3"]
        A["(0,0) = 1"] --- B["(0,1) = 1"]
        A --- C["(1,0) = 1"]
        D["(2,2) = 1"]
    end
    G --> R["Đảo 1: 3 ô<br/>Đảo 2: 1 ô"]
    R --> ANS(["Kết quả: 3"])
```

Quy trình loang một đảo:

```mermaid
flowchart TD
    S["Gặp ô (r, c) = 1"] --> M["Đặt ô = 0, đẩy vào ngăn xếp<br/>area = 0"]
    M --> Q{"Ngăn xếp rỗng?"}
    Q -- "Không" --> P["Lấy ô ra, area += 1"]
    P --> N["Với 4 hàng xóm là đất:<br/>đặt = 0 rồi đẩy vào"]
    N --> Q
    Q -- "Có" --> U(["best = max(best, area)"])
```

### Các bước giải

1. `best = 0`. Duyệt mọi ô `(r, c)`.
2. Nếu ô là 1: đặt về 0, đẩy vào ngăn xếp, `area = 0`.
3. Khi ngăn xếp còn phần tử: lấy ra, tăng `area`; với mỗi hàng xóm trong lưới và là 1, đặt về 0 rồi đẩy vào.
4. Cập nhật `best = max(best, area)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(R · C): mỗi ô được đẩy vào ngăn xếp tối đa một lần, mỗi lần xét 4 hàng xóm.
- **Bộ nhớ:** O(R · C) cho ngăn xếp trong trường hợp xấu nhất (cả lưới là đất).

### Sau bài này bạn nên biết

- Bài "vùng", "đảo", "khu vực" trên lưới gần như luôn là **thành phần liên thông + flood fill**.
- Đánh dấu đã thăm **ngay khi đẩy vào**, không phải khi lấy ra.
- Sửa trực tiếp lưới đầu vào tiết kiệm bộ nhớ nhưng làm mất dữ liệu; nếu cần giữ nguyên, dùng mảng `visited` riêng.
- Với lưới lớn, ưu tiên ngăn xếp tường minh thay vì đệ quy.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): đếm số đảo, cùng khung flood fill.
- [463. Island Perimeter](#p0463): đo chu vi thay vì diện tích, chỉ cần đếm cạnh giáp nước.
- [827. Making A Large Island](#p0827): được đổi một ô nước thành đất; gán nhãn và kích thước cho từng đảo rồi thử ghép.
- [934. Shortest Bridge](#p0934): loang một đảo rồi BFS nhiều nguồn sang đảo còn lại.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [1020. Number of Enclaves](#p1020) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0721"></a>721. Accounts Merge

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/accounts-merge/) · [Lời giải 4 ngôn ngữ](../../medium/0721-accounts-merge/)

### Bài toán hỏi gì

Mỗi tài khoản gồm một tên và một số email. Hai tài khoản thuộc cùng một người nếu chúng có chung ít nhất một email, trực tiếp hoặc qua một chuỗi tài khoản trung gian. Hãy gộp lại và trả về, cho mỗi người, tên kèm toàn bộ email đã sắp xếp.

### Cách nghĩ

- **Ngây thơ:** so từng cặp tài khoản, gộp khi có email chung, rồi lặp lại cho tới khi không gộp thêm được. Mỗi vòng tốn O(n²) phép so sánh tập hợp và có thể phải lặp nhiều vòng vì quan hệ **bắc cầu** (A chung với B, B chung với C thì A, B, C là một người).
- **Đổi góc nhìn:** cái quyết định "cùng người" là **email**, không phải tên (hai người khác nhau có thể trùng tên). Hãy coi mỗi email là một **đỉnh**; mỗi tài khoản nối các email của nó lại với nhau. Một người chính là một **thành phần liên thông**.
- "Gom các phần tử thành nhóm khi đọc dần các quan hệ" là đất diễn của **Union-Find** (Disjoint Set Union): mỗi tài khoản chỉ cần hợp mọi email với email đầu tiên của nó, tổng cộng E phép hợp.
- Cũng có thể dựng đồ thị kề rồi DFS/BFS; độ phức tạp tương đương. Union-Find gọn hơn vì không cần lưu cạnh.
- **Chi tiết hay bị sai:** đề cho phép trả các tài khoản theo **thứ tự bất kỳ**, nhưng **bên trong** mỗi tài khoản thì tên phải đứng đầu và email phải sắp theo mã ký tự. Vì vậy bộ test dùng chế độ `unordered` (chỉ bỏ qua thứ tự của danh sách ngoài), không dùng `unordered_nested` vì chế độ đó sẽ trộn tên vào giữa các email và không còn kiểm tra được thứ tự bên trong. Trong C#, phép so sánh chuỗi mặc định phụ thuộc văn hóa (culture) nên `Lee_9@b.com` và `lee@a.com` có thể ra thứ tự khác; phải dùng `StringComparer.Ordinal`.

### Kiến thức cần có trước

- Đồ thị, thành phần liên thông; DFS/BFS ([200. Number of Islands](#p0200)).
- Union-Find với nén đường đi ([547. Number of Provinces](#p0547), [684. Redundant Connection](#p0684)).
- Bảng băm ánh xạ chuỗi sang chuỗi.

### Ý tưởng và sơ đồ

Ví dụ ba tài khoản cùng tên "Sam": `{s1, s2}`, `{s3, s2}`, `{s5, s3}` và một tài khoản riêng `{s4}`. Các email nối với nhau thành hai thành phần:

```mermaid
flowchart LR
    s1["s1"] --- s2["s2"]
    s3["s3"] --- s2
    s5["s5"] --- s3
    s4["s4 (đứng riêng)"]
```

Kết quả: `["Sam", s1, s2, s3, s5]` và `["Sam", s4]`, dù cả bốn tài khoản cùng tên.

Luồng xử lý với Union-Find:

```mermaid
flowchart TD
    A["Đọc một tài khoản [name, e1, e2, ...]"] --> B{"email mới?"}
    B -- "Có" --> C["parent[e] = e<br/>owner[e] = name"] --> D["union(e1, e)"]
    B -- "Không" --> D
    D --> A
    A -. "hết tài khoản" .-> G["Gom email theo find(e)"]
    G --> H["Mỗi nhóm: sắp xếp email<br/>thêm owner[gốc] lên đầu"]
    H --> R(["Danh sách tài khoản đã gộp"])
```

### Các bước giải

1. Với mỗi tài khoản, lấy tên và email đầu tiên `first`.
2. Với mỗi email `e` của tài khoản: nếu mới thì tạo tập riêng và ghi `owner[e] = name`; sau đó `union(first, e)`.
3. Duyệt mọi email, gom vào nhóm theo gốc `find(e)`.
4. Với mỗi nhóm, sắp xếp email theo mã ký tự và đặt tên của gốc lên đầu.

### Độ phức tạp

- **Thời gian:** O(E log E), E là tổng số email; phần sắp xếp chiếm ưu thế, các thao tác Union-Find gần như hằng số.
- **Bộ nhớ:** O(E) cho các bảng `parent`, `owner` và các nhóm.

### Sau bài này bạn nên biết

- Khi "cùng nhóm" là quan hệ **bắc cầu**, hãy nghĩ ngay tới thành phần liên thông và Union-Find.
- Chọn **đúng thứ làm đỉnh** (ở đây là email, không phải tài khoản hay tên) là nửa lời giải.
- Email trùng trong cùng một tài khoản phải được loại; dùng tập/bảng băm làm khóa thì tự động xử lý.
- Thứ tự sắp xếp chuỗi khác nhau giữa các ngôn ngữ: Python, JS sắp theo mã ký tự, C# cần `Ordinal`.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông trên ma trận kề, bài nhập môn Union-Find.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dùng Union-Find (hoặc tập băm) để gom các số liên tiếp.
- [990. Satisfiability of Equality Equations](#p0990): hợp các biến bằng nhau rồi kiểm tra mâu thuẫn.
- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh tạo chu trình.

### Bài liên quan (cùng tag)

- [1202. Smallest String With Swaps](#p1202) (Array, Breadth-First Search, Depth-First Search, Hash Table, Sorting, String, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p0743"></a>743. Network Delay Time

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/network-delay-time/) · [Lời giải 4 ngôn ngữ](../../medium/0743-network-delay-time/)

### Bài toán hỏi gì

Có `n` nút mạng nối bằng các cạnh **có hướng**, mỗi cạnh có thời gian truyền không âm. Một tín hiệu phát ra từ nút `k`. Hỏi sau bao lâu mọi nút đều nhận được tín hiệu, hoặc -1 nếu có nút không bao giờ nhận được.

### Cách nghĩ

- Tín hiệu lan theo mọi đường cùng lúc, nên mỗi nút nhận tín hiệu ở thời điểm bằng **độ dài đường đi ngắn nhất** từ `k` tới nó. Thời điểm mọi nút đều nhận được là **giá trị lớn nhất** trong các khoảng cách ngắn nhất đó.
- Vậy bài toán là: tìm đường đi ngắn nhất từ một nguồn tới mọi nút, trọng số không âm. Đây là sân nhà của **Dijkstra**.
- Vì sao BFS thường không đủ? BFS đúng khi mọi cạnh cùng trọng số. Ở đây một đường nhiều cạnh có thể ngắn hơn đường một cạnh (ví dụ `1→2` mất 5 nhưng `1→3→2` mất 2).
- **Ý tưởng của Dijkstra:** luôn "chốt" nút chưa chốt có khoảng cách tạm thời nhỏ nhất. Do trọng số không âm, không đường nào đi vòng qua các nút xa hơn có thể làm nó ngắn hơn nữa. Sau khi chốt, dùng nó để cập nhật (nới lỏng) các nút kề.
- **Chọn cách cài đặt:** `n ≤ 100`, nên thay vì hàng đợi ưu tiên, ta quét mảng để tìm nút gần nhất: O(n²) cho phần chọn, đơn giản và như nhau ở cả bốn ngôn ngữ (JavaScript không có heap sẵn). Với đồ thị lớn và thưa, hãy dùng heap để được O(E log V).

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS trên đồ thị không trọng số, ví dụ [127. Word Ladder](#p0127).
- Hàng đợi ưu tiên (heap) cho phiên bản Dijkstra trên đồ thị lớn.

### Ý tưởng và sơ đồ

Ví dụ ba nút, nguồn là 1, cạnh `1→2 (5)`, `1→3 (1)`, `3→2 (1)`:

```mermaid
flowchart LR
    N1(("1")) -- "5" --> N2(("2"))
    N1 -- "1" --> N3(("3"))
    N3 -- "1" --> N2
```

Diễn biến khoảng cách tạm thời:

```mermaid
flowchart TD
    A["Đầu: dist = [1: 0, 2: ∞, 3: ∞]"] --> B["Chốt 1 (0)<br/>nới: dist[2] = 5, dist[3] = 1"]
    B --> C["Chốt 3 (1)<br/>nới: dist[2] = min(5, 1+1) = 2"]
    C --> D["Chốt 2 (2)"]
    D --> R(["max khoảng cách = 2"])
```

Một vòng của thuật toán:

```mermaid
flowchart TD
    S["Tìm nút u chưa chốt có dist nhỏ nhất"] --> Q{"Có u với dist hữu hạn?"}
    Q -- "Không" --> F(["Dừng"])
    Q -- "Có" --> M["Chốt u"] --> L["Với mỗi cạnh u → v, trọng số w:<br/>dist[v] = min(dist[v], dist[u] + w)"] --> S
```

### Các bước giải

1. Dựng danh sách kề từ `times`.
2. `dist[k] = 0`, các nút khác là vô cùng; mảng `done` đánh dấu nút đã chốt.
3. Lặp tối đa `n` lần: chọn nút chưa chốt có `dist` nhỏ nhất; nếu không có (chỉ còn vô cùng) thì dừng; chốt nó và nới lỏng các cạnh đi ra.
4. Lấy max của `dist[1..n]`; nếu là vô cùng trả về -1, ngược lại trả về giá trị đó.

### Độ phức tạp

- **Thời gian:** O(n² + E): n lần chọn, mỗi lần quét n nút; mỗi cạnh được nới lỏng một lần.
- **Bộ nhớ:** O(n + E) cho danh sách kề và mảng khoảng cách.

### Sau bài này bạn nên biết

- Nhận diện: "thời gian để mọi nơi nhận được" = **max của các đường đi ngắn nhất** từ nguồn.
- Dijkstra chỉ đúng khi **trọng số không âm**; có cạnh âm thì dùng Bellman-Ford.
- Hai cách cài: quét mảng O(V²) hợp với đồ thị dày hoặc nhỏ; heap O(E log V) hợp với đồ thị lớn và thưa.
- Nút không tới được giữ khoảng cách vô cùng: đừng quên trường hợp trả về -1.
- Nút đánh số từ 1, nên cấp phát mảng kích thước `n + 1`.

### Bài nâng cao gợi ý

- [787. Cheapest Flights Within K Stops](#p0787): đường đi rẻ nhất có giới hạn số chặng, thường giải bằng Bellman-Ford hoặc BFS theo tầng.
- [1514. Path with Maximum Probability](#p1514): Dijkstra với phép nhân xác suất thay cho phép cộng.
- [1631. Path With Minimum Effort](#p1631): Dijkstra trên lưới với chi phí là chênh lệch lớn nhất dọc đường.

### Bài liên quan (cùng tag)

- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [3123. Find Edges in Shortest Paths](#p3123) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [778. Swim in Rising Water](#p0778) (Breadth-First Search, Depth-First Search, Dijkstra's Algorithm, Heap (Priority Queue))

---

## <a id="p0749"></a>749. Contain Virus

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/contain-virus/) · [Lời giải 4 ngôn ngữ](../../hard/0749-contain-virus/)

### Bài toán hỏi gì

Trên lưới, một số ô bị nhiễm virus. Mỗi đêm virus lan sang bốn ô kề chưa nhiễm. Mỗi ngày bạn được xây tường quanh **một** vùng nhiễm liên thông: vùng đang đe dọa nhiều ô lành nhất. Tường đặt trên các cạnh giữa vùng đó và ô lành. Mô phỏng tới khi virus không lan được nữa và trả về tổng số đoạn tường đã xây.

### Cách nghĩ

- Đề bài đã **chỉ định chiến lược** (luôn chặn vùng nguy hiểm nhất), nên không có gì để tối ưu: việc của ta là **mô phỏng chính xác**. Độ khó nằm ở việc tách đúng các khái niệm và cập nhật trạng thái cẩn thận.
- **Phân biệt hai đại lượng** cho mỗi vùng:
  - **Số ô lành bị đe dọa** (đếm ô **phân biệt**): dùng để chọn vùng cần chặn.
  - **Số tường cần xây** (đếm **cạnh** giữa ô nhiễm và ô lành): dùng để cộng vào đáp án.
  Hai số này khác nhau vì một ô lành có thể tiếp xúc với vùng ở nhiều phía (cần nhiều tường nhưng chỉ tính một ô bị đe dọa). Nhầm hai đại lượng là lỗi phổ biến nhất của bài này.
- **Đánh dấu ba trạng thái:** 0 lành, 1 đang nhiễm, 2 đã cách ly. Vùng đã cách ly không bao giờ lan nữa, nên đổi thành 2 để các vòng sau bỏ qua.
- **Thứ tự trong một ngày:** tìm mọi vùng (flood fill) và tính hai đại lượng → chặn vùng đe dọa nhiều nhất → các vùng còn lại lan sang các ô chúng đe dọa. Tập ô bị đe dọa đã tính sẵn chính là các ô sẽ bị nhiễm, nên không cần quét lại.
- Dừng khi không còn vùng nào, hoặc vùng nguy hiểm nhất không đe dọa ô nào.

### Kiến thức cần có trước

- Flood fill (DFS/BFS) để tìm vùng liên thông trên lưới: [200. Number of Islands](#p0200).
- Dùng tập hợp để đếm phần tử phân biệt.
- Mã hóa ô `(r, c)` thành một số `r * n + c` để đưa vào tập hợp.

### Ý tưởng và sơ đồ

Một ngày của mô phỏng:

```mermaid
flowchart TD
    A["Quét lưới, flood fill mọi vùng có giá trị 1"] --> B["Mỗi vùng: tập ô bị đe dọa (threat)<br/>và số cạnh tiếp xúc (need)"]
    B --> Q{"Không có vùng, hoặc<br/>threat lớn nhất rỗng?"}
    Q -- "Đúng" --> F(["Dừng, trả về tổng tường"])
    Q -- "Sai" --> C["Chọn vùng có threat lớn nhất<br/>tổng tường += need của nó"]
    C --> D["Đánh dấu vùng đó = 2 (cách ly)"]
    D --> E["Các vùng khác: mọi ô trong threat thành 1"]
    E --> A
```

Vì sao `threat` và `need` khác nhau. Ví dụ lưới `3 × 3` nhiễm cả viền, chỉ ô giữa lành:

```mermaid
flowchart LR
    V["Vùng viền 8 ô nhiễm"] --> T["threat = 1 ô (ô giữa)"]
    V --> W["need = 4 cạnh<br/>(ô giữa chạm vùng ở 4 phía)"]
    T --> R(["Chọn vùng theo 1, nhưng xây 4 tường"])
```

### Các bước giải

1. Lặp mỗi ngày: tạo mảng đánh dấu đã thăm; với mỗi ô bằng 1 chưa thăm, flood fill lấy danh sách ô của vùng, tập ô lành kề (`threat`) và số cạnh kề ô lành (`need`).
2. Nếu không có vùng nào, hoặc `threat` lớn nhất rỗng, dừng.
3. Cộng `need` của vùng có `threat` lớn nhất vào đáp án; gán mọi ô của vùng đó bằng 2.
4. Với mỗi vùng khác, gán mọi ô trong `threat` của nó bằng 1. Quay lại bước 1.

### Độ phức tạp

- **Thời gian:** O((m · n)²) trường hợp xấu: mỗi ngày quét toàn lưới O(m · n), và mỗi ngày cách ly ít nhất một vùng nên số ngày không vượt quá số vùng.
- **Bộ nhớ:** O(m · n) cho mảng đánh dấu, ngăn xếp và các tập `threat`.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy viết rõ **thứ tự sự kiện** trong một bước thời gian trước khi code.
- Tách bạch "đếm ô phân biệt" (dùng tập hợp) với "đếm cạnh tiếp xúc" (dùng bộ đếm).
- Dùng một giá trị thứ ba để đánh dấu trạng thái "đã xử lý vĩnh viễn" thay vì giữ thêm cấu trúc.
- Thông tin tính được ở một pha (tập `threat`) thường dùng lại được ở pha sau (lan nhiễm), đỡ một lần quét.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](#p0994): lan truyền theo từng phút trên lưới, BFS nhiều nguồn.
- [695. Max Area of Island](#p0695): flood fill và đo kích thước vùng.
- [130. Surrounded Regions](#p0130): flood fill từ biên để quyết định vùng nào bị bao vây.
- [827. Making A Large Island](#p0827): gán nhãn vùng rồi tính toán trên các ô biên giữa các vùng.

### Bài liên quan (cùng tag)

- [2596. Check Knight Tour Configuration](#p2596) (Array, Breadth-First Search, Depth-First Search, Matrix, Simulation)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0752"></a>752. Open the Lock

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/open-the-lock/) · [Lời giải 4 ngôn ngữ](../../medium/0752-open-the-lock/)

### Bài toán hỏi gì

Một ổ khóa có 4 bánh xe, mỗi bánh từ 0 đến 9 và quay vòng (9 lên thành 0, 0 xuống thành 9), ban đầu ở `0000`. Mỗi lần xoay một bánh đi một nấc. Một số tổ hợp bị cấm (khóa sẽ kẹt). Tìm số lần xoay ít nhất để tới tổ hợp đích, hoặc -1 nếu không thể.

### Cách nghĩ

- Đừng nghĩ theo "từng bánh xe" (xoay bánh nào trước, bao nhiêu nấc): các tổ hợp cấm khiến các bánh phụ thuộc lẫn nhau và cách tính riêng từng bánh không còn đúng.
- **Đổi góc nhìn:** coi mỗi tổ hợp là một **đỉnh của đồ thị**, mỗi lần xoay một nấc là một **cạnh**. Mỗi đỉnh có đúng 8 hàng xóm (4 bánh × 2 chiều). Câu hỏi "ít lần xoay nhất" trở thành **đường đi ngắn nhất trên đồ thị không trọng số**, tức là **BFS**.
- Không gian trạng thái chỉ có 10⁴ đỉnh, nên BFS duyệt hết cũng rất nhanh. Đồ thị không cần dựng sẵn: hàng xóm được sinh ra khi cần.
- **Mẹo gọn:** cho các tổ hợp cấm vào tập `seen` ngay từ đầu, BFS sẽ tự tránh chúng như thể đã thăm. Trường hợp đặc biệt: nếu `0000` bị cấm thì không đi đâu được, trả -1.
- **Tối ưu thêm (tùy chọn):** BFS hai chiều, loang đồng thời từ `0000` và từ đích, gặp nhau ở giữa, giảm số trạng thái phải thăm đáng kể khi không gian lớn.

### Kiến thức cần có trước

- BFS theo tầng bằng hàng đợi để tìm đường đi ngắn nhất.
- Mô hình hóa "trạng thái + phép biến đổi" thành đồ thị ngầm, như [127. Word Ladder](#p0127).
- Phép cộng/trừ vòng: `(d + 1) % 10` và `(d + 9) % 10`.

### Ý tưởng và sơ đồ

Các hàng xóm của `0000` (mỗi bánh xoay lên hoặc xuống một nấc):

```mermaid
flowchart LR
    S["0000"] --> A["1000"]
    S --> B["9000"]
    S --> C["0100"]
    S --> D["0900"]
    S --> E["0010"]
    S --> F["0090"]
    S --> G["0001"]
    S --> H["0009"]
```

BFS theo tầng, các ô cấm đã nằm sẵn trong `seen`:

```mermaid
flowchart TD
    I["seen = tập tổ hợp cấm<br/>0000 bị cấm? → -1"] --> Q0["Hàng đợi = [0000], steps = 0"]
    Q0 --> L["Lấy hết tầng hiện tại"]
    L --> T{"Gặp đích?"}
    T -- "Có" --> R(["Trả về steps"])
    T -- "Không" --> N["Sinh 8 hàng xóm,<br/>đẩy những tổ hợp chưa có trong seen"]
    N --> E{"Hàng đợi rỗng?"}
    E -- "Có" --> X(["Trả về -1"])
    E -- "Không: steps tăng 1" --> L
```

Ví dụ đích `0009` với tổ hợp cấm `8888`: `0009` là hàng xóm trực tiếp của `0000`, đáp án là 1, dù đi lên phải 9 nấc.

### Các bước giải

1. Cho mọi tổ hợp cấm vào `seen`. Nếu `0000` thuộc `seen`, trả về -1; ngược lại thêm `0000` vào `seen` và hàng đợi.
2. Xử lý từng tầng; `steps` là số tầng đã đi.
3. Với mỗi tổ hợp lấy ra: nếu là đích thì trả về `steps`; nếu không, với mỗi bánh thử xoay lên và xuống, đưa tổ hợp mới chưa thấy vào `seen` và hàng đợi.
4. Hàng đợi rỗng mà chưa gặp đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(10⁴ · 8 · 4): mỗi trạng thái mở rộng một lần, sinh 8 hàng xóm, mỗi hàng xóm là chuỗi dài 4.
- **Bộ nhớ:** O(10⁴) cho tập `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Bài "số bước ít nhất để biến trạng thái A thành B, mỗi bước chi phí như nhau" gần như luôn là **BFS trên đồ thị ngầm**.
- Đưa các trạng thái cấm vào `seen` từ đầu là cách gọn để loại chúng.
- Đánh dấu `seen` **lúc đẩy vào hàng đợi**, không phải lúc lấy ra, để tránh đẩy trùng.
- Khi không gian lớn, BFS hai chiều có thể giảm mạnh số trạng thái phải thăm.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): BFS trên đồ thị ngầm của các từ khác nhau một ký tự.
- [773. Sliding Puzzle](#p0773): mỗi trạng thái là một cấu hình bảng, BFS tìm số bước ít nhất.
- [433. Minimum Genetic Mutation](#p0433): cùng khuôn mẫu với bảng chữ cái 4 ký tự.
- [279. Perfect Squares](10-quy-hoach-dong.md#p0279): BFS theo tầng trên các số còn lại.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Bidirectional Search, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table, String)
- [1036. Escape a Large Maze](#p1036) (Array, Bidirectional Search, Breadth-First Search, Hash Table)

---

## <a id="p0753"></a>753. Cracking the Safe

**Độ khó:** Khó · **Tag:** String, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Eulerian Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/cracking-the-safe/) · [Lời giải 4 ngôn ngữ](../../hard/0753-cracking-the-safe/)

### Bài toán hỏi gì

Một két sắt mở ngay khi `n` chữ số gõ gần nhất (mỗi chữ số trong `0 … k-1`) trùng với mật mã. Tìm một chuỗi **ngắn nhất** mà gõ hết chuỗi đó chắc chắn mở được két, tức là chuỗi chứa mọi mã `n` chữ số làm một đoạn con liên tiếp.

### Cách nghĩ

- **Cận dưới:** có `k^n` mã khác nhau, còn một chuỗi dài `L` chỉ có `L - n + 1` "cửa sổ" độ dài `n`. Vậy `L ≥ k^n + n - 1`, và đạt được cận này khi và chỉ khi **mọi cửa sổ là một mã khác nhau**. Chuỗi như vậy gọi là **dãy de Bruijn**.
- **Ngây thơ:** quay lui thử từng chữ số, cấm lặp mã. Chạy được với dữ liệu nhỏ nhưng không có gì đảm bảo không phải quay lui rất sâu.
- **Mô hình hóa thành đồ thị (bước nhảy quan trọng):** gọi **đỉnh** là `n - 1` chữ số gõ gần nhất. Gõ thêm chữ số `d` từ đỉnh `u` sẽ chuyển sang đỉnh "bỏ chữ đầu của `u`, thêm `d` vào cuối". Cạnh đó **chính là** mã `u + d`. Mỗi mã là đúng một cạnh, nên bài toán trở thành: **đi qua mọi cạnh đúng một lần**, tức là tìm **chu trình Euler**.
- **Vì sao chu trình Euler tồn tại:** mỗi đỉnh có đúng `k` cạnh ra (gõ `0 … k-1`) và `k` cạnh vào, và đồ thị liên thông mạnh. Đó đúng là điều kiện của chu trình Euler trên đồ thị có hướng.
- **Thuật toán Hierholzer:** đi theo các cạnh chưa dùng cho tới khi kẹt, rồi lùi lại, ghi chữ số của cạnh khi rời khỏi nó. Các chữ số được ghi theo thứ tự ngược, đảo lại là xong. Viết bằng ngăn xếp tường minh để tránh đệ quy sâu (tới 4096 cạnh).
- Có một lời giải tham lam nổi tiếng (luôn thử chữ số lớn nhất chưa tạo mã cũ) cũng cho dãy de Bruijn, nhưng chứng minh nó khó hơn; mô hình chu trình Euler giải thích được **vì sao** đáp án tồn tại.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào và bậc ra.
- Chu trình/đường đi Euler và thuật toán Hierholzer ([332. Reconstruct Itinerary](#p0332) là bài luyện tốt).
- DFS bằng ngăn xếp tường minh.

### Ý tưởng và sơ đồ

Với `n = 2`, `k = 2`: các đỉnh là `"0"` và `"1"`, bốn cạnh là bốn mã `00, 01, 10, 11`:

```mermaid
flowchart LR
    Z(("0")) -- "gõ 0: mã 00" --> Z
    Z -- "gõ 1: mã 01" --> O(("1"))
    O -- "gõ 0: mã 10" --> Z
    O -- "gõ 1: mã 11" --> O
```

Một chu trình Euler từ đỉnh `0`: `00 → 01 → 11 → 10`. Viết chữ số của đỉnh đầu (`"0"`) rồi nối chữ số của từng cạnh: `"0" + "0110"` = `"00110"`, độ dài `2^2 + 2 - 1 = 5`, chứa đủ `00, 01, 11, 10`.

Vòng lặp Hierholzer bằng ngăn xếp:

```mermaid
flowchart TD
    S["ngăn xếp = [(đỉnh 0, không chữ số)]"] --> Q{"ngăn xếp rỗng?"}
    Q -- "Rồi" --> R(["đảo các chữ số đã ghi,<br/>thêm n-1 số 0 ở đầu"])
    Q -- "Chưa" --> T{"đỉnh trên cùng còn<br/>chữ số chưa dùng e?"}
    T -- "Còn" --> P["dùng e, đẩy (đỉnh kế, e)"] --> Q
    T -- "Hết" --> O["lấy ra, ghi chữ số của nó"] --> Q
```

Đỉnh được mã hóa thành số nguyên cơ số `k`, nên đỉnh kế là `(u * k + e) mod k^(n-1)`, không cần cắt chuỗi.

Bộ kiểm thử của repo không so với một chuỗi cố định (có rất nhiều đáp án đúng) mà kiểm tra tính chất: đúng độ dài `k^n + n - 1`, chỉ dùng chữ số `0 … k-1`, và mọi cửa sổ độ dài `n` khác nhau.

### Các bước giải

1. Số đỉnh `N = k^(n-1)`; `next[u]` là chữ số chưa dùng tiếp theo của đỉnh `u`.
2. Đẩy `(0, không)` vào ngăn xếp.
3. Lặp: nếu đỉnh trên cùng còn chữ số `e < k`, tăng `next[u]` và đẩy `((u*k + e) mod N, e)`; ngược lại lấy ra và ghi chữ số của nó (nếu có).
4. Đảo danh sách chữ số, nối sau `n - 1` số `0`.

### Độ phức tạp

- **Thời gian:** O(k^n): mỗi cạnh được đẩy và lấy ra đúng một lần.
- **Bộ nhớ:** O(k^n) cho ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- **"Phủ mọi tổ hợp với chồng lấn tối đa"** thường là chu trình Euler trên đồ thị de Bruijn: đỉnh là phần chồng lấn, cạnh là đối tượng cần phủ.
- Khi bài yêu cầu "dùng mỗi *cạnh* một lần" hãy nghĩ tới Euler (dễ, tuyến tính); "thăm mỗi *đỉnh* một lần" là Hamilton (khó, NP-đầy-đủ). Đặt mã lên cạnh thay vì lên đỉnh là chìa khóa.
- Hierholzer ghi kết quả **khi lùi lại**, nên thứ tự ra là ngược.
- Trường hợp biên: `n = 1` (chỉ một đỉnh rỗng với `k` vòng lặp) và `k = 1` (đáp án là `n` số `0`).

### Bài nâng cao gợi ý

- [332. Reconstruct Itinerary](#p0332): đường đi Euler với yêu cầu thứ tự từ điển nhỏ nhất.
- [2097. Valid Arrangement of Pairs](#p2097): đường đi Euler tổng quát trên đồ thị có hướng.
- [89. Gray Code](05-toan-va-bit.md#p0089): mã Gray, một cách khác để đi qua mọi mã nhị phân với mỗi bước chỉ đổi một bit.

### Bài liên quan (cùng tag)

- [332. Reconstruct Itinerary](#p0332) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, String)
- [2097. Valid Arrangement of Pairs](#p2097) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory)
- [399. Evaluate Division](#p0399) (Depth-First Search, Graph Theory, String)
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246) (Depth-First Search, Graph Theory, String)
- [3387. Maximize Amount After Two Days of Conversions](#p3387) (Depth-First Search, Graph Theory, String)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search, String)

---

## <a id="p0773"></a>773. Sliding Puzzle

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Backtracking, Breadth-First Search, Memoization, Matrix, Heuristic Search, Bidirectional Search, A* Search · [Đề bài trên LeetCode](https://leetcode.com/problems/sliding-puzzle/) · [Lời giải 4 ngôn ngữ](../../hard/0773-sliding-puzzle/)

### Bài toán hỏi gì

Một bảng 2 x 3 chứa các ô số 1 đến 5 và một ô trống (số 0). Mỗi bước được trượt một ô kề cạnh vào chỗ trống. Hỏi cần ít nhất bao nhiêu bước để bảng về đúng thứ tự `[[1,2,3],[4,5,0]]`, hoặc trả về -1 nếu không bao giờ đạt được.

### Cách nghĩ

- **Thử suy nghĩ tham lam** (đưa từng số về chỗ của nó) nhanh chóng thất bại: đặt đúng một ô có thể buộc phải phá ô khác, và không có quy tắc cục bộ nào đảm bảo tối ưu.
- **Đổi góc nhìn:** đừng nhìn từng ô, hãy coi **cả bảng là một trạng thái**. Một bước trượt đưa trạng thái này sang trạng thái khác. Vậy ta có một **đồ thị ẩn**: đỉnh là các cách sắp xếp bảng, cạnh là một bước trượt.
- Câu hỏi "ít bước nhất" trên đồ thị mà mọi cạnh có trọng số 1 chính là **đường đi ngắn nhất không trọng số**, công cụ chuẩn là **BFS**.
- Đồ thị có lớn không? Chỉ có 6! = 720 cách xếp 6 ký hiệu, nên BFS duyệt hết cũng chỉ vài trăm trạng thái. Đây là dấu hiệu quan trọng: **không gian trạng thái nhỏ thì cứ BFS toàn bộ**.
- Mẹo cài đặt: mã hóa bảng thành chuỗi 6 ký tự (ví dụ `"412503"`) để làm khóa băm, và tính sẵn với ô trống ở vị trí `i` thì nó đổi chỗ được với những vị trí nào: `0:[1,3]`, `1:[0,2,4]`, `2:[1,5]`, `3:[0,4]`, `4:[1,3,5]`, `5:[2,4]`.
- Vì sao có thể trả -1? Chỉ đúng một nửa số cách xếp đến được đích (lý luận chẵn lẻ của hoán vị, giống trò 15 ô). BFS tự phát hiện: hàng đợi cạn mà chưa gặp đích.

### Kiến thức cần có trước

- BFS trên lưới và đồ thị, ý nghĩa "lớp thứ k là các đỉnh cách nguồn k bước".
- Mã hóa trạng thái thành chuỗi hoặc số để đưa vào bảng băm.
- Bài BFS tìm đường ngắn nhất trên đồ thị ẩn: [127. Word Ladder](#p0127).

### Ý tưởng và sơ đồ

Chỉ số của bảng sau khi trải phẳng, và các cạnh mà ô trống có thể đi:

```mermaid
flowchart LR
    I0["0"] --- I1["1"] --- I2["2"]
    I3["3"] --- I4["4"] --- I5["5"]
    I0 --- I3
    I1 --- I4
    I2 --- I5
```

Vài lớp đầu của BFS từ `[[4,1,2],[5,0,3]]` (chuỗi `"412503"`, đáp án 5):

```mermaid
flowchart TD
    S["412503<br/>bước 0"] --> A["402513"]
    S --> B["412053"]
    S --> C["412530"]
    A --> A1["042513<br/>bước 2"]
    A --> A2["420513<br/>bước 2"]
    C --> C1["410532<br/>bước 2"]
    B --> B1["012453<br/>bước 2"]
    B1 --> M["... tiếp tục theo lớp ..."]
    M --> G(["123450 ở bước 5"])
```

Mỗi trạng thái chỉ được đưa vào hàng đợi **một lần** (lần đầu gặp là lần gần nhất), nên khoảng cách ghi lại luôn là ngắn nhất.

### Các bước giải

1. Trải bảng thành chuỗi `start`; đích là `"123450"`.
2. Khởi tạo hàng đợi với `start` và bảng `dist[start] = 0`.
3. Lấy trạng thái đầu hàng đợi; nếu là đích thì trả về khoảng cách.
4. Tìm vị trí ô trống `z`, với mỗi vị trí kề `nb` trong bảng tính sẵn, đổi chỗ để được trạng thái mới; nếu chưa thấy thì ghi `dist + 1` và đưa vào hàng đợi.
5. Hàng đợi cạn mà chưa tới đích: trả về -1.

### Độ phức tạp

- **Thời gian:** O(S · 6) với S ≤ 720 trạng thái, mỗi trạng thái sinh tối đa 3 hàng xóm và mất O(6) để tạo chuỗi. Với bảng cố định 2 x 3, đây là hằng số.
- **Bộ nhớ:** O(S) cho bảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Mẫu **BFS trên không gian trạng thái**: khi "đối tượng" thay đổi theo từng bước và hỏi số bước ít nhất, hãy coi mỗi cấu hình là một đỉnh.
- Luôn **ước lượng số trạng thái** trước khi chọn BFS; nếu quá lớn (ví dụ bảng 4 x 4 có 16!/2 trạng thái) thì cần BFS hai chiều hoặc A* với heuristic như khoảng cách Manhattan.
- Bảng hàng xóm tính sẵn giúp tránh tính toán tọa độ dễ sai.
- Tính chẵn lẻ của hoán vị giải thích vì sao một nửa số cấu hình là vô vọng.

### Bài nâng cao gợi ý

- [752. Open the Lock](#p0752): BFS trên trạng thái 4 chữ số, có các trạng thái bị cấm.
- [127. Word Ladder](#p0127): BFS trên đồ thị ẩn của các từ, có thể tăng tốc bằng BFS hai chiều.
- [854. K-Similar Strings](#p0854): BFS trên chuỗi với phép hoán đổi, cần cắt tỉa hàng xóm khéo léo.
- [1091. Shortest Path in Binary Matrix](#p1091): BFS đường ngắn nhất trên lưới, bản dễ hơn để luyện tay.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Dynamic Programming, Memoization)
- [542. 01 Matrix](#p0542) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Dynamic Programming, Memoization)

---

## <a id="p0778"></a>778. Swim in Rising Water

**Độ khó:** Khó · **Tag:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Minimax, Heap (Priority Queue), Matrix, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/swim-in-rising-water/) · [Lời giải 4 ngôn ngữ](../../hard/0778-swim-in-rising-water/)

### Bài toán hỏi gì

Một lưới n x n chứa các độ cao khác nhau từ 0 đến n²-1. Tại thời điểm t, mực nước là t và ta được đi tức thời giữa các ô kề nhau nếu cả hai ô đều có độ cao không quá t. Tìm thời điểm sớm nhất có thể đi từ góc trên trái tới góc dưới phải.

### Cách nghĩ

- **Diễn đạt lại:** đi được tại thời điểm t nghĩa là có một đường đi mà **ô cao nhất trên đường ≤ t**. Vậy đáp án là: trong mọi đường đi, chọn đường có **giá trị lớn nhất nhỏ nhất**. Đây là bài **minimax path**, không phải tổng trọng số như đường đi ngắn nhất thông thường.
- **Ngây thơ:** thử từng t từ 0 lên, mỗi lần BFS kiểm tra liên thông: O(n² · n²) = O(n⁴). Với n = 50 vẫn chạy được, nhưng có ba cách hay hơn:
  1. **Tìm kiếm nhị phân trên t** + BFS: "đi được tại t" là tính chất đơn điệu (đi được tại t thì đi được tại mọi t' > t). O(n² log n²).
  2. **Dijkstra biến thể:** chi phí đường = max thay vì tổng, dùng heap. O(n² log n).
  3. **Hợp nhất theo thứ tự độ cao (union-find):** đây là cách repo chọn.
- **Quan sát làm cách 3 đẹp:** độ cao là **hoán vị của 0..n²-1**, nên mỗi khi nước dâng thêm 1 đơn vị thì **đúng một ô mới** trở nên đi được. Thay vì BFS lại từ đầu, ta chỉ cần nối ô mới với các ô kề đã ngập. Câu hỏi "hai góc đã liên thông chưa" là câu hỏi sở trường của **union-find**.
- Không cần sắp xếp: chỉ cần mảng `pos[v]` cho biết ô nào có độ cao v.

### Kiến thức cần có trước

- BFS/DFS kiểm tra liên thông trên lưới, như [200. Number of Islands](#p0200).
- Cấu trúc **union-find** (find có nén đường, union).
- Ý tưởng tìm kiếm nhị phân trên đáp án khi điều kiện đơn điệu.

### Ý tưởng và sơ đồ

Lưới `[[0, 2], [1, 3]]`, nước dâng từng mức:

```mermaid
flowchart LR
    T0["t = 0<br/>ngập ô (0,0)<br/>chưa nối góc"] --> T1["t = 1<br/>ngập (1,0), nối với (0,0)"]
    T1 --> T2["t = 2<br/>ngập (0,1), nối với (0,0)"]
    T2 --> T3["t = 3<br/>ngập (1,1), nối với (1,0), (0,1)"]
    T3 --> R(["Hai góc chung gốc: trả về 3"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    A["t = 0"] --> B["Ô mới: pos[t]"]
    B --> C["Với mỗi ô kề có độ cao ≤ t:<br/>union(ô mới, ô kề)"]
    C --> D{"find(góc đầu) == find(góc cuối)?"}
    D -- "Có" --> R(["Trả về t"])
    D -- "Không" --> E["t = t + 1"] --> B
```

So sánh ba hướng: tìm kiếm nhị phân hỏi "t này đủ chưa?" nhiều lần; Dijkstra mở rộng theo đường tốt nhất; union-find đi đúng một lượt theo thời gian thật của bài toán, nên vừa đơn giản vừa gần tuyến tính.

### Các bước giải

1. Dựng `pos[v] = r * n + c` cho mọi ô.
2. Khởi tạo union-find với n² phần tử.
3. Với `t = 0, 1, 2, ...`: lấy ô `pos[t]`, hợp nhất với mỗi ô kề có độ cao ≤ t.
4. Sau mỗi bước, nếu góc `0` và góc `n² - 1` chung gốc thì trả về `t`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n²)), gần tuyến tính theo số ô (α là hàm Ackermann ngược).
- **Bộ nhớ:** O(n²) cho `pos` và mảng cha.

### Sau bài này bạn nên biết

- Nhận diện **minimax path**: "giá trị lớn nhất trên đường càng nhỏ càng tốt" thì dùng Dijkstra với max, tìm kiếm nhị phân + BFS, hoặc union-find theo thứ tự trọng số (giống ý tưởng của Kruskal).
- Khi các ô/cạnh được "bật" dần theo một thứ tự, **union-find gia tăng** trả lời câu hỏi liên thông rẻ hơn nhiều so với BFS lại từ đầu.
- Khai thác ràng buộc đặc biệt (ở đây là hoán vị 0..n²-1) có thể bỏ được cả bước sắp xếp.

### Bài nâng cao gợi ý

- [1631. Path With Minimum Effort](#p1631): minimax path với chi phí là chênh lệch độ cao giữa hai ô kề.
- [1970. Last Day Where You Can Still Cross](#p1970): các ô bị ngập dần, hỏi liên thông theo thời gian; union-find hoặc tìm kiếm nhị phân.
- [743. Network Delay Time](#p0743): Dijkstra chuẩn với tổng trọng số, để so sánh với biến thể max.

### Bài liên quan (cùng tag)

- [1631. Path With Minimum Effort](#p1631) (Array, Binary Search, Breadth-First Search, Depth-First Search, Dijkstra's Algorithm, Heap (Priority Queue), Matrix, Union-Find)
- [1970. Last Day Where You Can Still Cross](#p1970) (Array, Binary Search, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812) (Array, Binary Search, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0785"></a>785. Is Graph Bipartite?

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/is-graph-bipartite/) · [Lời giải 4 ngôn ngữ](../../medium/0785-is-graph-bipartite/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng dưới dạng danh sách kề (có thể không liên thông). Hỏi có thể chia các đỉnh thành hai nhóm sao cho mọi cạnh đều nối hai đỉnh thuộc hai nhóm khác nhau không (đồ thị hai phía).

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia đỉnh thành hai nhóm: 2^V cách, bất khả thi.
- **Câu hỏi then chốt:** khi đã đặt một đỉnh vào nhóm A, các đỉnh khác có còn tự do không? **Không.** Mọi hàng xóm của nó bị **buộc** vào nhóm B, hàng xóm của chúng bị buộc vào A, và cứ thế lan ra cả thành phần liên thông. Vậy trong mỗi thành phần chỉ có đúng **hai** cách tô (và chúng là đảo màu của nhau), không phải 2^V.
- Nên ta chỉ cần **lan truyền màu bằng BFS (hoặc DFS)**: tô đỉnh xuất phát màu 0, mỗi hàng xóm chưa tô nhận màu ngược lại. Nếu gặp một cạnh nối hai đỉnh **cùng màu**, sự ép buộc đã mâu thuẫn, đồ thị không hai phía.
- Ý nghĩa sâu hơn: mâu thuẫn xảy ra đúng khi đồ thị có **chu trình độ dài lẻ**. Đi vòng một chu trình lẻ thì màu đổi một số lẻ lần, quay về đỉnh đầu với màu ngược chính nó.
- **Bẫy:** đồ thị có thể **không liên thông**, nên phải bắt đầu BFS từ mọi đỉnh chưa được tô.

### Kiến thức cần có trước

- BFS/DFS trên đồ thị cho bởi danh sách kề.
- Duyệt mọi thành phần liên thông, như [200. Number of Islands](#p0200).
- Khái niệm chu trình và tính chẵn lẻ độ dài.

### Ý tưởng và sơ đồ

Đồ thị chu trình 4 đỉnh `0-1-2-3-0` (hai phía) và đồ thị có tam giác `0-1-2` (không hai phía):

```mermaid
flowchart LR
    subgraph OK["Chu trình chẵn: tô được"]
        A0["0: màu 0"] --- A1["1: màu 1"]
        A1 --- A2["2: màu 0"]
        A2 --- A3["3: màu 1"]
        A3 --- A0
    end
    subgraph BAD["Có tam giác: mâu thuẫn"]
        B0["0: màu 0"] --- B1["1: màu 1"]
        B0 --- B2["2: màu 1"]
        B1 -. "cùng màu 1!" .- B2
    end
```

Xử lý mỗi cạnh trong BFS:

```mermaid
flowchart TD
    U["Lấy u ra khỏi hàng đợi"] --> V["Xét hàng xóm v"]
    V --> Q{"v đã tô màu?"}
    Q -- "Chưa" --> C["color[v] = 1 - color[u]<br/>đưa v vào hàng đợi"]
    Q -- "Rồi" --> S{"color[v] == color[u]?"}
    S -- "Có" --> F(["false"])
    S -- "Không" --> N["Hàng xóm tiếp theo"]
    C --> N
    N --> V
```

### Các bước giải

1. Đặt `color[i] = -1` cho mọi đỉnh.
2. Với mỗi đỉnh `s` chưa tô: tô màu 0 và BFS từ `s`.
3. Với mỗi cạnh `u - v` gặp trong BFS: nếu `v` chưa tô thì tô màu ngược `u` và đưa vào hàng đợi; nếu `v` cùng màu `u` thì trả về false.
4. Tô xong mọi thành phần mà không mâu thuẫn: trả về true.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi một lần, mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(V) cho mảng màu và hàng đợi.

### Sau bài này bạn nên biết

- Đồ thị hai phía ⇔ tô được bằng 2 màu ⇔ **không có chu trình lẻ**.
- Mẫu **lan truyền ràng buộc**: khi một lựa chọn ép buộc mọi lựa chọn lân cận, chỉ cần BFS/DFS để kiểm tra mâu thuẫn, không cần thử hết.
- Luôn nhớ trường hợp đồ thị **không liên thông** và đỉnh cô lập.
- Union-find cũng giải được: mọi hàng xóm của u phải cùng một nhóm, và nhóm đó không được chứa u.

### Bài nâng cao gợi ý

- [886. Possible Bipartition](#p0886): cùng bài nhưng phải tự dựng đồ thị từ danh sách cặp "ghét nhau".
- [1042. Flower Planting With No Adjacent](#p1042): tô màu với 4 màu, mỗi đỉnh có tối đa 3 hàng xóm nên tham lam là đủ.
- [207. Course Schedule](#p0207): kiểm tra một tính chất toàn cục khác của đồ thị (không có chu trình có hướng) bằng BFS/DFS.

### Bài liên quan (cùng tag)

- [886. Possible Bipartition](#p0886) (Bipartite Graph, Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory, Union-Find)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0787"></a>787. Cheapest Flights Within K Stops

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/cheapest-flights-within-k-stops/) · [Lời giải 4 ngôn ngữ](../../medium/0787-cheapest-flights-within-k-stops/)

### Bài toán hỏi gì

Có `n` thành phố và các chuyến bay một chiều kèm giá vé. Tìm tổng giá rẻ nhất để đi từ `src` tới `dst` mà dừng chân trung gian không quá `k` lần; nếu không có cách nào thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi lộ trình bằng DFS với độ sâu tối đa `k + 1` chuyến. Số lộ trình bùng nổ theo hàm mũ.
- **Thử Dijkstra thuần:** Dijkstra chốt mỗi thành phố với giá rẻ nhất, bất kể đi bao nhiêu chặng. Nhưng ở đây, một đường rẻ mà **nhiều chặng** có thể chiếm chỗ của một đường đắt hơn chút nhưng **ít chặng**, và chỉ đường ít chặng mới còn đủ "quota" để đi tiếp tới đích. Vậy trạng thái thực sự là cặp (thành phố, số chặng đã dùng), không chỉ thành phố.
- **Câu hỏi then chốt:** "dừng tối đa `k` lần" chính là "đi tối đa `k + 1` chuyến bay". Thuật toán nào tự nhiên đếm **số cạnh**? Bellman-Ford: sau vòng nới lỏng thứ `r`, giá tới mỗi đỉnh là giá rẻ nhất dùng **không quá `r` cạnh**.
- **Cái bẫy:** điều trên chỉ đúng nếu mỗi vòng chỉ nới lỏng từ **kết quả của vòng trước**. Nếu cập nhật trực tiếp trên cùng một mảng, trong một vòng ta có thể nối hai chuyến liền nhau và vượt quota. Vì vậy mỗi vòng sao chép mảng giá trước khi nới lỏng.
- Đây cũng là một bài DP: `cost[r][v] = min(cost[r-1][v], cost[r-1][u] + giá(u→v))`, và ta chỉ giữ hai hàng.

### Kiến thức cần có trước

- Biểu diễn đồ thị có hướng có trọng số bằng danh sách cạnh.
- Ý tưởng nới lỏng cạnh (relaxation) của Bellman-Ford và Dijkstra, ví dụ [743. Network Delay Time](#p0743).
- DP theo "số bước" (số cạnh đã dùng).

### Ý tưởng và sơ đồ

Ví dụ: 0→1 giá 100, 1→2 giá 100, 0→2 giá 500, `src = 0`, `dst = 2`, `k = 1` (tối đa 2 chuyến):

```mermaid
flowchart LR
    R0["Vòng 0<br/>cost = [0, ∞, ∞]"] -- "nới từ vòng 0" --> R1["Vòng 1 (≤ 1 chuyến)<br/>cost = [0, 100, 500]"]
    R1 -- "nới từ vòng 1" --> R2["Vòng 2 (≤ 2 chuyến)<br/>cost = [0, 100, 200]"]
    R2 --> A(["Đáp án 200"])
```

Nếu `k = 0` thì chỉ chạy vòng 1 và đáp án là 500. Lý do cần bản sao mảng ở mỗi vòng:

```mermaid
flowchart TD
    E["Duyệt cạnh u → v giá p"] --> Q{"Đọc cost[u] từ đâu?"}
    Q -- "Từ mảng của vòng trước" --> OK["nxt[v] = min(nxt[v], cost[u] + p)<br/>mỗi vòng thêm đúng ≤ 1 chuyến"]
    Q -- "Từ mảng đang sửa" --> BAD["Có thể nối 2 chuyến trong 1 vòng<br/>vượt giới hạn k"]
```

### Các bước giải

1. `cost[src] = 0`, các thành phố khác là vô cùng.
2. Lặp `k + 1` lần: chép `cost` sang `nxt`; với mỗi chuyến `u → v` giá `p`, nếu `cost[u] + p < nxt[v]` thì cập nhật `nxt[v]`; sau đó `cost = nxt`.
3. Trả về `cost[dst]`, hoặc `-1` nếu vẫn là vô cùng.

### Độ phức tạp

- **Thời gian:** O(k · E): `k + 1` vòng, mỗi vòng duyệt mọi chuyến bay.
- **Bộ nhớ:** O(n) cho hai mảng giá.

### Sau bài này bạn nên biết

- Khi đường đi bị giới hạn **số cạnh**, hãy nghĩ tới Bellman-Ford giới hạn vòng hoặc DP theo số bước, không phải Dijkstra thuần.
- Muốn dùng Dijkstra thì phải mở rộng trạng thái thành (đỉnh, số chặng), và không được bỏ qua một đỉnh chỉ vì đã thấy giá rẻ hơn với nhiều chặng hơn.
- Lỗi kinh điển: cập nhật tại chỗ trong một vòng Bellman-Ford làm đường đi "nhảy cóc" nhiều cạnh.
- Trong C#, kiểm tra vô cùng trước khi cộng để tránh tràn `int.MaxValue`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): đường đi ngắn nhất không giới hạn số cạnh, Dijkstra chuẩn.
- [1514. Path with Maximum Probability](#p1514): Dijkstra với phép nhân xác suất thay cho phép cộng.
- [1631. Path With Minimum Effort](#p1631): Dijkstra trên lưới với chi phí là giá trị lớn nhất trên đường.
- [1976. Number of Ways to Arrive at Destination](#p1976): vừa tìm đường ngắn nhất vừa đếm số đường đạt giá đó.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [3123. Find Edges in Shortest Paths](#p3123) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Dynamic Programming, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p0797"></a>797. All Paths From Source to Target

**Độ khó:** Trung bình · **Tag:** Backtracking, Depth-First Search, Breadth-First Search, Graph Theory, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/all-paths-from-source-to-target/) · [Lời giải 4 ngôn ngữ](../../medium/0797-all-paths-from-source-to-target/)

### Bài toán hỏi gì

Cho một đồ thị có hướng không chu trình (DAG) với các đỉnh `0 .. n-1`, dưới dạng danh sách kề. Liệt kê mọi đường đi từ đỉnh 0 tới đỉnh `n - 1` (thứ tự các đường không quan trọng).

### Cách nghĩ

- **Đầu ra quyết định chi phí:** đề yêu cầu **liệt kê** mọi đường, và số đường có thể tới cỡ 2ⁿ⁻². Không thuật toán nào nhanh hơn kích thước đầu ra, nên mục tiêu là sinh mỗi đường đúng một lần, không lãng phí.
- **Câu hỏi then chốt:** làm sao đi qua mọi đường mà không phải lưu từng đường dở dang riêng? Dùng **DFS quay lui**: giữ một ngăn xếp `path` là đường hiện tại, bước sang đỉnh kề, đệ quy, rồi **lùi lại** (bỏ đỉnh vừa thêm) để thử nhánh khác.
- **Vì sao không cần tập `visited`?** Trong đồ thị thường, DFS cần `visited` để tránh lặp vô hạn. Nhưng đồ thị ở đây **không có chu trình**, nên một đường đi không bao giờ quay lại đỉnh cũ và đệ quy luôn dừng. Hơn nữa, ta **muốn** đi qua một đỉnh nhiều lần theo các đường khác nhau, nên đánh dấu `visited` toàn cục sẽ làm mất đường.
- **BFS cũng được:** đưa cả đường dở vào hàng đợi, nhưng tốn bộ nhớ hơn vì lưu nhiều bản sao cùng lúc.
- **Bẫy:** khi tới đích phải lưu **bản sao** của `path`, vì `path` còn tiếp tục thay đổi.

### Kiến thức cần có trước

- Duyệt đồ thị bằng DFS, biểu diễn danh sách kề.
- Khuôn mẫu quay lui (thêm, đệ quy, bỏ), như trong [46. Permutations](09-quay-lui.md#p0046) hay [78. Subsets](09-quay-lui.md#p0078).
- Khái niệm DAG: đồ thị có hướng không chu trình.

### Ý tưởng và sơ đồ

Đồ thị `[[1, 2], [3], [3], []]` và cây đệ quy của DFS:

```mermaid
flowchart TD
    R["dfs(0)<br/>path = [0]"] --> A["dfs(1)<br/>path = [0, 1]"]
    R --> B["dfs(2)<br/>path = [0, 2]"]
    A --> A3(["dfs(3): đích<br/>lưu [0, 1, 3]"])
    B --> B3(["dfs(3): đích<br/>lưu [0, 2, 3]"])
```

Khuôn quay lui tại một đỉnh:

```mermaid
flowchart TD
    U["dfs(u)"] --> Q{"u = n - 1?"}
    Q -- "Có" --> SAVE(["Lưu bản sao path"])
    Q -- "Không" --> L["Với mỗi v kề u"]
    L --> P["path.push(v)"]
    P --> D["dfs(v)"]
    D --> POP["path.pop()"]
    POP --> L
```

### Các bước giải

1. Khởi tạo `path = [0]`, gọi `dfs(0)`.
2. Trong `dfs(u)`: nếu `u` là đỉnh cuối, lưu bản sao `path` rồi quay về.
3. Ngược lại, với mỗi đỉnh kề `v`: thêm `v` vào `path`, gọi `dfs(v)`, rồi bỏ `v`.
4. Trả về danh sách đường đã lưu.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) trong trường hợp xấu nhất: tối đa 2ⁿ⁻² đường, mỗi đường sao chép mất O(n).
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể đầu ra.

### Sau bài này bạn nên biết

- Bài **liệt kê tất cả** thường là quay lui; độ phức tạp gắn với kích thước đầu ra.
- Trên DAG không cần `visited` khi liệt kê đường; trên đồ thị có chu trình thì phải đánh dấu các đỉnh **trên đường hiện tại** (và bỏ đánh dấu khi lùi).
- Nếu chỉ cần **đếm** số đường thay vì liệt kê, dùng DP trên DAG (ghi nhớ số đường từ mỗi đỉnh) để tránh bùng nổ.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): phát hiện chu trình trong đồ thị có hướng, bước đầu để biết đồ thị có phải DAG.
- [210. Course Schedule II](#p0210): sắp xếp topo trên DAG.
- [802. Find Eventual Safe States](#p0802): tìm các đỉnh mà mọi đường đi từ đó đều kết thúc, dùng tô màu ba trạng thái.
- [329. Longest Increasing Path in a Matrix](#p0329): DFS có ghi nhớ trên một DAG ngầm.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [2192. All Ancestors of a Node in a Directed Acyclic Graph](#p2192) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0802"></a>802. Find Eventual Safe States

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-eventual-safe-states/) · [Lời giải 4 ngôn ngữ](../../medium/0802-find-eventual-safe-states/)

### Bài toán hỏi gì

Cho một đồ thị có hướng. Một đỉnh gọi là **an toàn** nếu mọi đường đi xuất phát từ nó đều dừng lại ở một đỉnh không có cạnh ra. Liệt kê các đỉnh an toàn theo thứ tự tăng dần.

### Cách nghĩ

- **Ngây thơ:** từ mỗi đỉnh, duyệt mọi đường đi để xem có đường nào chạy mãi không. Lặp lại cho từng đỉnh thì rất tốn, và đường đi có thể vô hạn nếu có chu trình.
- **Đổi góc nhìn:** một đỉnh *không* an toàn chính là đỉnh có thể đi tới một **chu trình**. Còn đỉnh an toàn thì được định nghĩa đệ quy rất gọn: đỉnh cụt (không có cạnh ra) là an toàn; một đỉnh là an toàn khi **tất cả** các cạnh ra đều dẫn tới đỉnh an toàn.
- Chữ "tất cả" gợi ngay tới **thuật toán Kahn**: đếm số cạnh ra "chưa được xác nhận", đỉnh nào về 0 thì xác nhận an toàn. Muốn lan từ đỉnh cụt ngược về các đỉnh trỏ tới nó, ta cần **đồ thị đảo chiều**.
- Đỉnh nằm trên chu trình (hoặc đi được tới chu trình) không bao giờ có bộ đếm về 0, nên tự nhiên bị loại.
- Cách khác là DFS ba màu (trắng/xám/đen), gặp đỉnh xám là có chu trình. Cách Kahn tránh đệ quy sâu nên an toàn hơn khi n lớn.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề, đảo chiều cạnh.
- Sắp xếp tô-pô bằng hàng đợi (Kahn), như trong [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).

### Ý tưởng và sơ đồ

Ví dụ `graph = [[1,2],[2,3],[5],[0],[5],[],[]]`. Đỉnh 0, 1, 3 tạo chu trình 0 → 1 → 3 → 0, nên không an toàn.

```mermaid
flowchart LR
    N0(("0")) --> N1(("1"))
    N0 --> N2(("2"))
    N1 --> N2
    N1 --> N3(("3"))
    N3 --> N0
    N2 --> N5(("5"))
    N4(("4")) --> N5
    N6(("6"))
```

Quá trình "bóc vỏ" từ các đỉnh cụt trên đồ thị đảo chiều:

```mermaid
flowchart TD
    A["Bậc ra: 0:2, 1:2, 2:1, 3:1, 4:1, 5:0, 6:0<br/>Hàng đợi: 5, 6"] --> B["Lấy 5: an toàn<br/>giảm bậc của 2 và 4 về 0"]
    B --> C["Lấy 6: an toàn"]
    C --> D["Lấy 2: an toàn<br/>bậc của 0 còn 1, của 1 còn 1"]
    D --> E["Lấy 4: an toàn"]
    E --> R(["Hàng đợi rỗng<br/>Kết quả [2, 4, 5, 6]"])
```

### Các bước giải

1. Tính bậc ra của mỗi đỉnh và xây danh sách đỉnh trước `preds` (đồ thị đảo).
2. Đưa mọi đỉnh có bậc ra 0 vào hàng đợi.
3. Lấy một đỉnh ra, đánh dấu an toàn; với mỗi đỉnh trước của nó, giảm bậc ra đi 1, nếu về 0 thì đưa vào hàng đợi.
4. Duyệt chỉ số từ nhỏ đến lớn, trả về các đỉnh đã đánh dấu.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào hàng đợi tối đa một lần, mỗi cạnh được giảm một lần.
- **Bộ nhớ:** O(V + E) cho đồ thị đảo.

### Sau bài này bạn nên biết

- Định nghĩa dạng "**mọi** lựa chọn đều tốt thì tốt" thường giải bằng bộ đếm giảm dần như Kahn; dạng "**có một** lựa chọn tốt" thì lan theo kiểu BFS thường.
- Đảo chiều đồ thị để lan thông tin từ "đích" ngược về "nguồn".
- Đỉnh tự trỏ vào chính nó (khuyên) cũng là một chu trình; cách đếm bậc xử lý đúng mà không cần trường hợp riêng.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): phát hiện chu trình bằng Kahn, nền tảng trực tiếp của bài này.
- [210. Course Schedule II](#p0210): in ra thứ tự tô-pô.
- [797. All Paths From Source to Target](#p0797): duyệt đường đi trên DAG.
- [2050. Parallel Courses III](#p2050): Kahn kết hợp DP trên DAG.

### Bài liên quan (cùng tag)

- [2360. Longest Cycle in a Graph](#p2360) (Breadth-First Search, Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [2127. Maximum Employees to Be Invited to a Meeting](#p2127) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [2876. Count Visited Nodes in a Directed Graph](#p2876) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p0803"></a>803. Bricks Falling When Hit

**Độ khó:** Khó · **Tag:** Array, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/bricks-falling-when-hit/) · [Lời giải 4 ngôn ngữ](../../hard/0803-bricks-falling-when-hit/)

### Bài toán hỏi gì

Một lưới gồm các viên gạch; viên gạch chỉ đứng vững nếu nối được (qua các ô kề cạnh) tới hàng trên cùng. Lần lượt đập vỡ một số ô; sau mỗi lần đập, mọi viên mất kết nối với hàng trên cùng sẽ rơi mất. Cho biết mỗi lần đập làm rơi bao nhiêu viên.

### Cách nghĩ

- **Ngây thơ:** sau mỗi lần đập, chạy BFS/DFS từ hàng trên cùng để tìm các viên còn đứng, rồi xóa phần còn lại. Mỗi lần O(R·C), với tới 4·10⁴ lần đập thì quá chậm.
- **Khó khăn thật sự:** đây là bài **cắt kết nối**. Union-Find gộp rất nhanh nhưng **không tách được**.
- **Câu hỏi mở khóa:** nếu xem phim **tua ngược** thì sao? Đập vỡ theo chiều xuôi trở thành **đặt gạch lại** theo chiều ngược, tức là chỉ còn phép **gộp**, đúng sở trường của Union-Find.
- Thêm một đỉnh ảo `roof` nối với mọi viên ở hàng 0. Khi đặt lại một viên, thành phần chứa `roof` lớn lên; số viên "được kéo vào" `roof` (trừ chính viên vừa đặt) chính là số viên đã rơi khi đập viên đó theo chiều xuôi.
- Cẩn thận: lần đập vào ô vốn **trống** không làm gì cả, và ta phải nhìn lưới **ban đầu** để biết điều này.

### Kiến thức cần có trước

- Union-Find có gộp theo kích thước và nén đường đi, như trong [721. Accounts Merge](#p0721).
- Kỹ thuật **xử lý ngoại tuyến theo thứ tự ngược** để biến xóa thành thêm.
- Duyệt lưới bốn hướng, như [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Luồng xử lý tổng thể:

```mermaid
flowchart TD
    A["Sao chép lưới, xóa mọi ô bị đập"] --> B["Union-Find cho phần còn lại<br/>hàng 0 nối với roof"]
    B --> C["Duyệt các lần đập từ cuối về đầu"]
    C --> Q{"Ô này ban đầu có gạch?"}
    Q -- "Không" --> Z["Đáp án 0"]
    Q -- "Có" --> D["before = size(roof)<br/>đặt gạch lại, gộp với roof và hàng xóm<br/>after = size(roof)"]
    D --> E["Đáp án max(0, after - before - 1)"]
```

Ví dụ lưới `[[1,0,0,0],[1,1,1,0]]`, đập ô `(1,0)`:

```mermaid
flowchart LR
    S["Sau khi xóa (1,0):<br/>roof gồm (0,0)<br/>(1,1), (1,2) là nhóm riêng"] --> P["Đặt lại (1,0):<br/>gộp với (0,0) và (1,1)"]
    P --> T["roof tăng từ 2 lên 5<br/>5 - 2 - 1 = 2"]
    T --> R(["Lần đập rơi 2 viên"])
```

### Các bước giải

1. Sao chép lưới; đặt mọi ô bị đập thành 0.
2. Tạo Union-Find cho `R·C + 1` phần tử (thêm `roof`). Với mỗi viên còn lại: nếu ở hàng 0 thì gộp với `roof`; gộp với các hàng xóm là gạch.
3. Duyệt các lần đập từ cuối lên đầu. Nếu ô đó trong lưới gốc là 0, đáp án là 0.
4. Ngược lại: ghi `before`, đặt gạch lại, gộp như bước 2 cho riêng ô này, ghi `after`.
5. Đáp án lần đập đó là `max(0, after - before - 1)`; `max` lo trường hợp viên đặt lại không nối được tới `roof`.

### Độ phức tạp

- **Thời gian:** O((R·C + H)·α(R·C)), gần như tuyến tính.
- **Bộ nhớ:** O(R·C).

### Sau bài này bạn nên biết

- Bài toán **xóa dần** mà biết trước mọi thao tác: hãy thử **làm ngược** để thành **thêm dần**.
- Đỉnh ảo (`roof`, "biển", "nguồn") giúp hỏi "có nối với biên không" chỉ bằng một lần `find`.
- Trừ 1 cho chính viên vừa đặt lại, và đừng đếm khi viên đó không chạm tới `roof`.

### Bài nâng cao gợi ý

- [1970. Last Day Where You Can Still Cross](#p1970): cũng tua ngược thời gian rồi dùng Union-Find với đỉnh ảo.
- [200. Number of Islands](#p0200): nền tảng duyệt thành phần liên thông trên lưới.
- [778. Swim in Rising Water](#p0778): thêm ô theo thứ tự và dùng Union-Find để biết khi nào hai điểm nối nhau.
- [721. Accounts Merge](#p0721): luyện Union-Find trên dữ liệu không phải lưới.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Matrix, Union-Find)

---

## <a id="p0815"></a>815. Bus Routes

**Độ khó:** Khó · **Tag:** Array, Hash Table, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/bus-routes/) · [Lời giải 4 ngôn ngữ](../../hard/0815-bus-routes/)

### Bài toán hỏi gì

Mỗi tuyến xe buýt chạy vòng mãi qua một danh sách bến cố định. Đứng ở một bến xuất phát và chỉ đi bằng xe buýt, tìm số **chuyến xe ít nhất** phải lên để tới bến đích, hoặc -1 nếu không thể.

### Cách nghĩ

- **Đọc kỹ chi phí:** ta đếm số lần **lên xe**, không đếm số bến. Đi dọc một tuyến bao xa cũng miễn phí; chỉ việc đổi sang tuyến khác mới tốn 1. Mọi bước đều có cùng giá 1, nên đây là bài **đường đi ngắn nhất không trọng số**, công cụ chuẩn là **BFS theo tầng**.
- **Chọn đỉnh cho đúng:** nếu coi mỗi bến là một đỉnh và nối mọi cặp bến cùng tuyến, một tuyến dài L sinh ra O(L²) cạnh; tổng có thể lên hàng trăm triệu. Cạnh đó cũng không mang đúng chi phí (đi qua hai bến cùng tuyến vẫn chỉ là một chuyến).
- **Quan sát then chốt:** hãy để **mỗi tầng BFS là một chuyến xe**. Từ các bến của tầng hiện tại, lên mọi tuyến chưa dùng đi qua bến đó, đi hết tuyến; mọi bến mới gặp trên tuyến thuộc tầng kế tiếp. Cần một bảng băm `bến → các tuyến đi qua` để biết được lên tuyến nào.
- **Vì sao nhanh:** một tuyến đã lên rồi thì lên lại không bao giờ tốt hơn (BFS đã gặp nó ở tầng sớm nhất), nên **đánh dấu tuyến đã dùng** và chỉ quét mỗi tuyến một lần. Tổng công việc tuyến tính theo tổng độ dài các tuyến.
- **Bẫy:** nếu bến xuất phát trùng bến đích thì đáp án là 0, kể cả khi bến đó không thuộc tuyến nào.

### Kiến thức cần có trước

- BFS theo tầng để tìm đường ngắn nhất khi mọi cạnh có giá như nhau, như [127. Word Ladder](#p0127).
- Bảng băm ánh xạ một giá trị sang danh sách (chỉ mục ngược).
- Ý tưởng mô hình hoá lại đồ thị: chọn cái gì làm đỉnh để cạnh mang đúng chi phí.

### Ý tưởng và sơ đồ

Với tuyến 0 = `[1, 2, 7]`, tuyến 1 = `[3, 6, 7]`, đi từ bến 1 tới bến 6. Đồ thị hai phía bến–tuyến cho thấy đường đi xen kẽ:

```mermaid
flowchart LR
    S1["Bến 1"] --> R0["Tuyến 0<br/>(chuyến thứ 1)"]
    R0 --> S2["Bến 2"]
    R0 --> S7["Bến 7"]
    S7 --> R1["Tuyến 1<br/>(chuyến thứ 2)"]
    R1 --> S3["Bến 3"]
    R1 --> S6(["Bến 6: đích"])
```

Mỗi lần đi từ "bến" sang "tuyến" là một lần lên xe. Các tầng BFS:

```mermaid
flowchart TD
    L0["Tầng 0: bến {1}"] --> L1["rides = 1: lên tuyến 0<br/>gặp bến 2, 7"]
    L1 --> L2["rides = 2: từ bến 7 lên tuyến 1<br/>(tuyến 0 đã dùng, bỏ qua)"]
    L2 --> F(["gặp bến 6 = đích, trả về 2"])
```

### Các bước giải

1. Nếu `source == target`, trả về 0.
2. Xây bảng `bến → danh sách tuyến` từ mọi tuyến.
3. BFS từ `source`; đầu mỗi tầng tăng `rides` thêm 1.
4. Với mỗi bến trong tầng, với mỗi tuyến chưa dùng qua bến đó: đánh dấu đã dùng, quét các bến của tuyến; gặp đích thì trả về `rides`, bến chưa thấy thì đưa vào tầng sau.
5. Hàng đợi rỗng mà chưa tới đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(S), với S là tổng số bến trên mọi tuyến: mỗi tuyến được quét một lần, danh sách tuyến của mỗi bến được đọc một lần.
- **Bộ nhớ:** O(S) cho bảng chỉ mục, các tập đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- Khi chi phí tính theo "số lần chuyển nhóm" chứ không theo số bước, hãy BFS **trên các nhóm** (hoặc trên đồ thị hai phía phần tử–nhóm).
- Đánh dấu **nhóm đã mở rộng** để tránh quét lại, biến bài O(S²) thành O(S).
- Luôn xét trường hợp xuất phát trùng đích trước khi chạy tìm kiếm.

### Bài nâng cao gợi ý

- [1345. Jump Game IV](#p1345): các vị trí cùng giá trị tạo thành nhóm; cũng phải "xoá nhóm sau khi dùng" để BFS không bị O(n²).
- [909. Snakes and Ladders](#p0909): BFS theo số lượt đi trên một mô hình đồ thị phải tự dựng.
- [787. Cheapest Flights Within K Stops](#p0787): thêm trọng số và giới hạn số chặng, phải chuyển sang Bellman-Ford hoặc Dijkstra có trạng thái.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Hash Table)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table)
- [752. Open the Lock](#p0752) (Array, Breadth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Hash Table)

---

## <a id="p0827"></a>827. Making A Large Island

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/making-a-large-island/) · [Lời giải 4 ngôn ngữ](../../hard/0827-making-a-large-island/)

### Bài toán hỏi gì

Trên lưới n × n gồm đất (1) và nước (0), được phép biến **tối đa một** ô nước thành đất. Tìm diện tích lớn nhất của một hòn đảo (các ô đất nối nhau theo 4 hướng) có thể có sau đó.

### Cách nghĩ

- **Ngây thơ:** thử lật từng ô nước rồi đo lại đảo lớn nhất bằng DFS: O(n²) ô nước × O(n²) mỗi lần đo = O(n⁴). Với n = 500 là quá chậm.
- **Quan sát then chốt:** lật một ô chỉ **nối các đảo chạm vào ô đó** (tối đa 4 đảo). Diện tích mới = 1 + tổng diện tích các đảo láng giềng. Diện tích các đảo **không đổi** giữa các lần thử, nên chỉ cần tính **một lần**.
- **Hai pha:**
  1. Loang (flood fill) để gán cho mỗi đảo một mã số, ghi mã vào từng ô và lưu `size[mã]`.
  2. Với mỗi ô nước, xem mã của 4 ô kề, **loại trùng**, rồi cộng diện tích.
- **Bẫy loại trùng:** một đảo hình chữ U có thể chạm ô nước từ hai, ba phía; nếu cộng hai lần sẽ sai. Dùng tập nhỏ để gom các mã khác nhau.
- **Trường hợp biên:** lưới toàn đất thì không có ô nào để lật, đáp án là n²; lưới toàn nước thì đáp án là 1.
- Loang bằng **ngăn xếp tường minh**: một đảo có thể tới 250.000 ô, đệ quy sẽ tràn ngăn xếp. Union-Find cũng làm được pha 1.

### Kiến thức cần có trước

- Loang trên lưới bằng DFS hoặc BFS, như [200. Number of Islands](#p0200).
- Tính diện tích đảo, như [695. Max Area of Island](#p0695).
- Tập băm nhỏ để loại trùng; tùy chọn: Union-Find.

### Ý tưởng và sơ đồ

Lưới `[[1,1,0],[1,0,1],[0,1,1]]` có hai đảo: A (3 ô, góc trên trái) và B (3 ô, góc dưới phải). Ô giữa chạm A hai lần và B hai lần:

```mermaid
flowchart TD
    G["Pha 1: gán mã<br/>A: 3 ô, B: 3 ô"] --> W["Pha 2: ô nước (1,1)<br/>láng giềng: A, A, B, B"]
    W --> D["Loại trùng: {A, B}"]
    D --> R(["1 + 3 + 3 = 7"])
```

Quy trình tổng thể:

```mermaid
flowchart LR
    S["Lưới"] --> P1["Loang từng đảo<br/>label[ô] = mã<br/>size[mã] = diện tích"]
    P1 --> B0["best = đảo lớn nhất"]
    B0 --> P2["Với mỗi ô nước:<br/>tập mã của 4 ô kề"]
    P2 --> U["best = max(best, 1 + tổng size)"]
    U --> E(["Trả về best"])
```

### Các bước giải

1. Duyệt lưới; gặp ô đất chưa gán mã thì loang bằng ngăn xếp, gán mã mới cho cả đảo và đếm diện tích.
2. Khởi tạo `best` bằng diện tích đảo lớn nhất (0 nếu không có đảo).
3. Với mỗi ô nước, gom các mã khác nhau của 4 ô kề, tính `1 + tổng diện tích` và cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô được gán mã một lần, mỗi ô nước xét 4 ô kề.
- **Bộ nhớ:** O(n²) cho mảng mã và ngăn xếp loang.

### Sau bài này bạn nên biết

- Khi phải thử nhiều thay đổi nhỏ trên cùng một cấu trúc, hãy **tiền xử lý** những gì không đổi (mã thành phần, kích thước) để mỗi lần thử chỉ tốn O(1).
- Gộp thông tin từ láng giềng phải **loại trùng** theo mã thành phần.
- Nhớ các trường hợp biên: toàn đất (không có gì để lật) và toàn nước.

### Bài nâng cao gợi ý

- [695. Max Area of Island](#p0695): bước nền của pha 1, tính diện tích từng đảo.
- [934. Shortest Bridge](#p0934): loang đánh dấu một đảo rồi BFS đa nguồn để nối với đảo kia.
- [1568. Minimum Number of Days to Disconnect Island](#p1568): câu hỏi ngược lại, bớt đất để chia cắt đảo.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [1020. Number of Enclaves](#p1020) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0834"></a>834. Sum of Distances in Tree

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-distances-in-tree/) · [Lời giải 4 ngôn ngữ](../../hard/0834-sum-of-distances-in-tree/)

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh đánh số `0..n-1`. Với **mỗi** đỉnh, tính tổng khoảng cách (số cạnh) từ nó tới tất cả các đỉnh còn lại.

### Cách nghĩ

- **Ngây thơ:** chạy BFS/DFS từ từng đỉnh, mỗi lần O(n), tổng O(n²). Với `n = 3 · 10⁴` là gần 10⁹ bước, quá chậm.
- **Tính được cho một gốc:** chọn gốc 0. Đi từ dưới lên, mỗi đỉnh `u` biết `size[u]` (số đỉnh trong cây con) và `down[u]` (tổng khoảng cách từ `u` tới các đỉnh trong cây con của nó). Khi gộp con `c` vào cha `p`, mọi đỉnh dưới `c` xa `p` hơn xa `c` đúng một cạnh, nên `down[p] += down[c] + size[c]`. Vậy `ans[0] = down[0]` có trong O(n).
- **Câu hỏi then chốt:** đã có đáp án cho `p`, đáp án cho con `c` khác bao nhiêu? Khi dời "điểm nhìn" qua cạnh `p — c`:
  - `size[c]` đỉnh nằm phía `c` mỗi đỉnh **gần hơn** 1;
  - `n - size[c]` đỉnh còn lại mỗi đỉnh **xa hơn** 1.
  - Vậy `ans[c] = ans[p] - size[c] + (n - size[c])`.
- Đây là kỹ thuật **đổi gốc** (re-rooting): một lượt từ dưới lên để có thông tin cây con, một lượt từ trên xuống để "chuyển gốc" qua từng cạnh với chi phí O(1).
- Cây có thể là một đường thẳng dài 3 · 10⁴ đỉnh, nên dùng ngăn xếp tự quản thay cho đệ quy để tránh tràn ngăn xếp gọi hàm.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề, DFS lặp bằng ngăn xếp.
- DP trên cây từ dưới lên (kích thước cây con), như ở [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Thứ tự duyệt sao cho cha đứng trước con (và đảo ngược để con đứng trước cha).

### Ý tưởng và sơ đồ

Cây ví dụ: `0 — 1`, `0 — 2`, `2 — 3`, `2 — 4`, `2 — 5`. Lượt 1 (từ dưới lên, gốc 0):

```mermaid
flowchart TD
    N0["0<br/>size 6, down 8"] --> N1["1<br/>size 1, down 0"]
    N0 --> N2["2<br/>size 4, down 3"]
    N2 --> N3["3<br/>size 1, down 0"]
    N2 --> N4["4<br/>size 1, down 0"]
    N2 --> N5["5<br/>size 1, down 0"]
```

`down[2] = 3 · (0 + 1) = 3`, `down[0] = (0 + 1) + (3 + 4) = 8`, nên `ans[0] = 8`.

Lượt 2 (từ trên xuống), dời gốc qua từng cạnh:

```mermaid
flowchart LR
    A0["ans[0] = 8"] -- "sang 1: -1 + 5" --> A1["ans[1] = 12"]
    A0 -- "sang 2: -4 + 2" --> A2["ans[2] = 6"]
    A2 -- "sang 3: -1 + 5" --> A3["ans[3] = 10"]
    A2 -- "sang 4: -1 + 5" --> A4["ans[4] = 10"]
    A2 -- "sang 5: -1 + 5" --> A5["ans[5] = 10"]
```

Ví dụ khi sang đỉnh 2: bốn đỉnh `{2, 3, 4, 5}` gần hơn 1, hai đỉnh `{0, 1}` xa hơn 1, nên `8 - 4 + 2 = 6`.

### Các bước giải

1. Dựng danh sách kề từ các cạnh.
2. DFS lặp từ 0, ghi `parent` và danh sách `order` trong đó mỗi đỉnh đứng sau cha.
3. Duyệt `order` ngược: với đỉnh `u` có cha `p`, `size[p] += size[u]` và `down[p] += down[u] + size[u]`.
4. `ans[0] = down[0]`; duyệt `order` xuôi: `ans[u] = ans[p] - size[u] + (n - size[u])`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt qua cây.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng.

### Sau bài này bạn nên biết

- **Đổi gốc** là mẫu chuẩn khi cần "một đáp án cho mỗi đỉnh làm gốc": tính trọn cho một gốc, rồi tìm công thức chuyển đáp án qua một cạnh.
- Công thức chuyển thường chỉ cần kích thước cây con: phía nào gần hơn, phía nào xa hơn.
- Một danh sách thứ tự DFS dùng được cho cả hai chiều: ngược cho DP từ dưới lên, xuôi cho truyền từ trên xuống.
- Tổng lớn nhất cỡ `n²/2`, vẫn vừa số nguyên 32 bit; với ràng buộc lớn hơn hãy dùng 64 bit.

### Bài nâng cao gợi ý

- [310. Minimum Height Trees](#p0310): tìm gốc tốt nhất; giải được bằng bóc lá hoặc đổi gốc.
- [2581. Count Number of Possible Root Nodes](13-cay-nhi-phan.md#p2581): đổi gốc với số dự đoán đúng thay cho khoảng cách.
- [2858. Minimum Edge Reversals So Every Node Is Reachable](#p2858): đổi gốc trên cây có hướng cạnh.
- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): DP từ dưới lên, mỗi cạnh đóng góp theo "dòng chảy" qua nó.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (DP on Trees, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [3241. Time Taken to Mark All Nodes](#p3241) (DP on Trees, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](13-cay-nhi-phan.md#p1372) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p0839"></a>839. Similar String Groups

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/similar-string-groups/) · [Lời giải 4 ngôn ngữ](../../hard/0839-similar-string-groups/)

### Bài toán hỏi gì

Cho một danh sách từ, tất cả là **hoán vị chữ cái** (anagram) của nhau. Hai từ gọi là "tương tự" nếu chúng bằng nhau hoặc đổi chỗ đúng hai chữ cái của từ này thì được từ kia. Các từ nối với nhau qua một chuỗi cặp tương tự thuộc cùng một nhóm. Đếm số nhóm.

### Cách nghĩ

- **Nhận dạng mô hình:** "nối qua một chuỗi quan hệ" là dấu hiệu của **thành phần liên thông**. Mỗi từ là một đỉnh, mỗi cặp tương tự là một cạnh, và đáp án là số thành phần liên thông.
- **Câu hỏi then chốt 1: kiểm tra tương tự thế nào cho rẻ?** Không cần thử mọi phép đổi chỗ. Vì hai từ là anagram của nhau, chúng tương tự khi và chỉ khi khác nhau ở đúng **0 hoặc 2** vị trí: nếu khác ở đúng hai vị trí `i`, `j` thì (do cùng tập chữ) bắt buộc `a[i] = b[j]` và `a[j] = b[i]`, một phép đổi chỗ là xong. Khác ở 1 vị trí là không thể với anagram, khác ở 3 trở lên thì một phép đổi không đủ. Dừng sớm khi đếm vượt 2.
- **Câu hỏi then chốt 2: dựng cạnh thế nào?** Có hai hướng: so mọi cặp từ (O(n² · m)) hoặc từ mỗi từ sinh mọi phép đổi chỗ rồi tra bảng băm (O(n · m³)). Với số từ vừa phải và từ có thể dài, so cặp đơn giản và an toàn.
- **Gộp nhóm:** dùng **union-find**. Mỗi lần hợp nhất hai tập khác nhau, số nhóm giảm 1. Mẹo tiết kiệm: nếu hai từ đã chung gốc thì khỏi so sánh chúng.

### Kiến thức cần có trước

- Union-find với nén đường đi.
- Đếm thành phần liên thông, như [200. Number of Islands](#p0200) hay [547. Number of Provinces](#p0547).
- Khái niệm anagram ([49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).

### Ý tưởng và sơ đồ

Với `["tars", "rats", "arts", "star"]`:

```mermaid
flowchart LR
    T["tars"] -- "khác 2 vị trí" --- R["rats"]
    R -- "khác 2 vị trí" --- A["arts"]
    S["star"]
```

`tars` và `arts` khác 3 vị trí nhưng vẫn cùng nhóm nhờ đi qua `rats`. `star` khác mọi từ còn lại ở 4 vị trí nên đứng riêng: có 2 nhóm.

Phép kiểm tra tương tự:

```mermaid
flowchart TD
    S["So từng vị trí của a và b"] --> D{"Số vị trí khác > 2?"}
    D -- "Có" --> F(["Không tương tự, dừng sớm"])
    D -- "Không, hết chuỗi" --> Q{"diff == 0 hoặc diff == 2?"}
    Q -- "Có" --> T(["Tương tự: hợp nhất hai tập"])
    Q -- "Không" --> F
```

### Các bước giải

1. Khởi tạo union-find với `n` tập riêng, `groups = n`.
2. Với mọi cặp `i < j`: tìm gốc `ri`, `rj`; nếu khác nhau và hai từ tương tự thì hợp nhất, `groups--`.
3. Trả về `groups`.

### Độ phức tạp

- **Thời gian:** O(n² · m), `m` là độ dài từ; các thao tác union-find gần như hằng số.
- **Bộ nhớ:** O(n) cho mảng cha.

### Sau bài này bạn nên biết

- "Nhóm theo quan hệ bắc cầu" = thành phần liên thông; union-find hoặc DFS/BFS đều giải được.
- Tận dụng điều kiện đặc biệt của đề (ở đây: mọi từ là anagram) để rút gọn phép kiểm tra cạnh.
- Hai cách dựng đồ thị ngầm: so mọi cặp, hoặc sinh hàng xóm rồi tra bảng băm. Chọn theo kích thước `n` và `m`.
- Bỏ qua cặp đã cùng tập là tối ưu nhỏ nhưng hiệu quả khi nhóm lớn.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông từ ma trận kề.
- [721. Accounts Merge](#p0721): union-find với khóa là chuỗi, cần gom kết quả theo nhóm.
- [854. K-Similar Strings](#p0854): số phép đổi chỗ ít nhất giữa hai anagram, giải bằng BFS.
- [990. Satisfiability of Equality Equations](#p0990): union-find cho quan hệ bằng nhau, rồi kiểm tra mâu thuẫn.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p0841"></a>841. Keys and Rooms

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/keys-and-rooms/) · [Lời giải 4 ngôn ngữ](../../medium/0841-keys-and-rooms/)

### Bài toán hỏi gì

Có `n` phòng đánh số `0 .. n-1`, chỉ phòng 0 mở sẵn. Trong mỗi phòng có một số chìa khóa mở các phòng khác. Hỏi bắt đầu từ phòng 0, ta có vào được tất cả các phòng hay không.

### Cách nghĩ

- **Đừng bị lừa bởi câu chuyện:** "phòng", "chìa khóa", "mở cửa" nghe như mô phỏng, nhưng hãy dịch sang ngôn ngữ đồ thị. Mỗi phòng là một **đỉnh**; chìa khóa mở phòng `k` nằm trong phòng `r` là một **cạnh có hướng** `r → k`.
- **Câu hỏi thật sự:** "mọi đỉnh có **đi tới được** từ đỉnh 0 không?". Đây là bài toán **tính liên thông/khả năng đến được (reachability)**, lời giải chuẩn là một lần DFS hoặc BFS.
- **Thứ tự có quan trọng không?** Không. Chìa đã nhặt thì dùng mãi được, không bị mất, nên tập phòng vào được chỉ lớn dần. Vì vậy không cần thử nhiều thứ tự hay quay lui; một lần duyệt là đủ.
- **Chi phí:** mỗi phòng được xét một lần, mỗi chìa khóa được nhìn một lần: O(n + k). Không có cách nào nhanh hơn vì ta phải đọc hết dữ liệu.
- Mẹo nhỏ: đếm số phòng đã đánh dấu trong lúc duyệt, cuối cùng so với `n`, khỏi phải quét lại mảng.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề (ở đây đề cho sẵn).
- DFS/BFS với mảng `seen` để không thăm lại đỉnh, như trong [133. Clone Graph](#p0133) hay [200. Number of Islands](#p0200).
- Ngăn xếp (stack) để viết DFS không đệ quy.

### Ý tưởng và sơ đồ

Ví dụ `rooms = [[1, 3], [3, 0, 1], [2], [0]]`: đồ thị có hướng như sau. Phòng 2 chỉ có cạnh **đi ra** (tới chính nó), không phòng nào giữ chìa của nó.

```mermaid
flowchart LR
    R0(["Phòng 0"]) --> R1["Phòng 1"]
    R0 --> R3["Phòng 3"]
    R1 --> R3
    R1 --> R0
    R3 --> R0
    R2["Phòng 2<br/>(không ai có chìa)"] --> R2
```

DFS bằng ngăn xếp từ phòng 0:

```mermaid
flowchart TD
    S["seen = {0}, stack = [0]"] --> A["pop 0: chìa 1, 3<br/>seen = {0, 1, 3}, stack = [1, 3]"]
    A --> B["pop 3: chìa 0 đã thấy"]
    B --> C["pop 1: chìa 3, 0, 1 đều đã thấy"]
    C --> D{"stack rỗng<br/>đếm = 3 = n?"}
    D -- "Không (3 < 4)" --> F(["false"])
```

### Các bước giải

1. Đánh dấu phòng 0 đã thấy, đẩy 0 vào ngăn xếp, `count = 1`.
2. Lấy một phòng ra khỏi ngăn xếp; với mỗi chìa khóa mở phòng chưa thấy: đánh dấu, tăng `count`, đẩy phòng đó vào ngăn xếp.
3. Lặp tới khi ngăn xếp rỗng.
4. Trả về `count == n`.

### Độ phức tạp

- **Thời gian:** O(n + k), với k là tổng số chìa khóa: mỗi phòng vào ngăn xếp tối đa một lần, mỗi chìa được xét một lần.
- **Bộ nhớ:** O(n) cho mảng `seen` và ngăn xếp.

### Sau bài này bạn nên biết

- Kỹ năng quan trọng nhất là **nhận ra đồ thị ẩn**: khi có các "trạng thái" và "cách đi từ trạng thái này sang trạng thái khác", hãy nghĩ tới đỉnh và cạnh.
- Bài "có đi tới được hết không" = một lần DFS/BFS + đếm. Không cần thuật toán phức tạp hơn.
- Đánh dấu `seen` **ngay khi đẩy vào** ngăn xếp (không phải khi lấy ra) để một phòng không bị đẩy nhiều lần.
- Với đồ thị có hướng, "đi tới được từ 0" khác với "liên thông mạnh"; ở đây chỉ cần chiều đi ra từ 0.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm số thành phần liên thông, chạy DFS từ mỗi đỉnh chưa thăm.
- [1971. Find if Path Exists in Graph](#p1971): cùng ý tưởng đến được, nhưng phải tự dựng danh sách kề từ danh sách cạnh.
- [207. Course Schedule](#p0207): đồ thị có hướng, lần này phải phát hiện chu trình.
- [847. Shortest Path Visiting All Nodes](#p0847): không chỉ hỏi đến được, mà hỏi đường ngắn nhất đi qua mọi đỉnh.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p0843"></a>843. Guess the Word

**Độ khó:** Khó · **Tag:** Array, Math, String, Minimax, Interactive, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/guess-the-word/) · [Lời giải 4 ngôn ngữ](../../hard/0843-guess-the-word/)

### Bài toán hỏi gì

Một từ bí mật nằm trong danh sách các từ khác nhau, cùng độ dài. Ta chỉ được hỏi qua đối tượng `Master`: `master.guess(word)` cho biết `word` trùng với từ bí mật ở bao nhiêu **vị trí** (hoặc `-1` nếu từ không có trong danh sách). Hãy đoán trúng từ bí mật mà không vượt quá số lần hỏi cho phép. Hàm không trả về gì; trình chấm chỉ xem ta có đoán trúng kịp hay không.

### Cách nghĩ

- **Ngây thơ 1:** đoán lần lượt từng từ. Với 100 từ và 10 lượt thì gần như chắc chắn thua.
- **Ngây thơ 2:** đoán một từ, rồi **lọc**: giữ lại những từ trùng với từ vừa đoán đúng bằng số vị trí mà `Master` trả lời (vì từ bí mật chắc chắn có tính chất đó). Lọc là ý đúng, nhưng nếu luôn đoán "từ đầu tiên còn lại" thì vẫn có thể thua. Với từ ngẫu nhiên, hai từ thường trùng **0** vị trí, nên câu trả lời "0" xuất hiện rất hay và chỉ loại được khoảng 20% danh sách.
- **Câu hỏi then chốt:** *đoán từ nào để dù câu trả lời là gì, số ứng viên còn lại cũng ít nhất?* Đây là tư duy **minimax** của trò chơi hai người: ta chọn nước đi, "đối thủ" (từ bí mật) chọn câu trả lời tệ nhất cho ta.
- Với mỗi từ thăm dò `w`, chia các ứng viên thành nhóm theo số vị trí trùng với `w` (0 đến 6). Nếu từ bí mật nằm trong nhóm lớn nhất, đó là số ứng viên còn lại. Chọn `w` có **nhóm lớn nhất nhỏ nhất**.
- **Mẹo mở rộng:** từ thăm dò không nhất thiết phải là ứng viên; một từ đã bị loại đôi khi chia nhóm tốt hơn. Khi hòa, ưu tiên ứng viên vì nó có thể chính là đáp án. Khi chỉ còn hai ứng viên thì cứ đoán thẳng.
- Lời giải này **tất định** (luôn chọn từ tốt nhất đầu tiên theo thứ tự danh sách), nên chạy lại cho cùng kết quả, rất tiện khi kiểm thử.

### Kiến thức cần có trước

- Bài tương tác (interactive): gọi API được cho sẵn thay vì đọc hết dữ liệu, như [374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374).
- Đếm số vị trí trùng nhau giữa hai chuỗi cùng độ dài.
- Ý niệm minimax: tối ưu cho trường hợp xấu nhất.

### Ý tưởng và sơ đồ

Một lượt chơi là một vòng lặp "chọn từ thăm dò, hỏi, lọc":

```mermaid
flowchart TD
    C["candidates = mọi từ"] --> P["Với mỗi từ w có thể thăm dò:<br/>đếm ứng viên theo số vị trí trùng với w"]
    P --> M["Chọn w có nhóm lớn nhất nhỏ nhất<br/>(hòa thì ưu tiên ứng viên)"]
    M --> G["m = master.guess(w)"]
    G --> Q{"m bằng độ dài từ?"}
    Q -- "Có" --> W(["Đoán trúng, dừng"])
    Q -- "Không" --> F["Giữ các ứng viên khác w<br/>trùng với w đúng m vị trí"]
    F --> P
```

Ví dụ với các từ `acckzz, ccbazz, eiowzz, abcczz` (bí mật `acckzz`). Số vị trí trùng giữa các từ:

```mermaid
flowchart LR
    A["acckzz"] -- "3" --> B["ccbazz"]
    A -- "2" --> E["eiowzz"]
    A -- "4" --> D["abcczz"]
    B -- "2" --> E
    B -- "2" --> D
    E -- "2" --> D
```

Thăm dò `acckzz` chia ba ứng viên còn lại thành ba nhóm một phần tử (trùng 3, 2, 4), nhóm lớn nhất chỉ là 1, nên nó được chọn và đoán trúng ngay lượt đầu.

### Các bước giải

1. `candidates` = toàn bộ danh sách.
2. Chọn từ thăm dò trong toàn bộ danh sách (hoặc trong `candidates` khi còn tối đa hai): với mỗi từ, đếm ứng viên theo số vị trí trùng, lấy nhóm lớn nhất; giữ từ có giá trị này nhỏ nhất, hòa thì ưu tiên ứng viên.
3. Gọi `master.guess`; nếu kết quả bằng độ dài từ thì dừng.
4. Giữ lại các ứng viên khác từ thăm dò và trùng với nó đúng số vị trí nhận được; lặp lại.

### Độ phức tạp

- **Thời gian:** O(g · n · c · L) với `g` số lần đoán, `n` số từ, `c` số ứng viên còn lại, `L` độ dài từ; tệ nhất O(g · n² · L), rất nhỏ với `n ≤ 100`.
- **Bộ nhớ:** O(n) cho danh sách ứng viên.

### Sau bài này bạn nên biết

- Mỗi câu trả lời là một **bộ lọc**: giữ đúng những phương án còn nhất quán với mọi câu trả lời đã nhận.
- **Minimax** chọn nước đi tốt nhất cho trường hợp xấu nhất; dùng được ở mọi trò đoán (Mastermind, Bulls and Cows).
- Một câu hỏi tốt là câu hỏi **chia đều** các khả năng, không nhất thiết là câu hỏi có thể trúng ngay.
- Bài tương tác cần lời giải tất định hoặc đủ chắc chắn: phụ thuộc may rủi thì có lúc vượt quá giới hạn lượt hỏi.

### Bài nâng cao gợi ý

- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375): minimax có chi phí, giải bằng quy hoạch động trên khoảng.
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299): cách tính câu trả lời của một trò đoán tương tự, nền tảng để viết bộ lọc.
- [374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374): bài tương tác đơn giản nhất, mỗi câu trả lời chia đôi không gian tìm kiếm.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Game Theory, Math, Minimax)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Game Theory, Math, Minimax)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Game Theory, Math, Minimax)
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406) (Array, Game Theory, Math, Minimax)
- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Game Theory, Math, Minimax)
- [1690. Stone Game VII](10-quy-hoach-dong.md#p1690) (Array, Game Theory, Math, Minimax)

---

## <a id="p0847"></a>847. Shortest Path Visiting All Nodes

**Độ khó:** Khó · **Tag:** Dynamic Programming, Bit Manipulation, Breadth-First Search, Graph Theory, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/0847-shortest-path-visiting-all-nodes/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng liên thông có tối đa 12 đỉnh. Tìm độ dài (số cạnh) của đường đi ngắn nhất ghé qua **mọi** đỉnh ít nhất một lần. Được bắt đầu và kết thúc ở bất kỳ đâu, được đi lại đỉnh và cạnh cũ.

### Cách nghĩ

- **Thử BFS thông thường:** BFS trên đỉnh tìm đường ngắn nhất giữa hai đỉnh, nhưng ở đây ta **được phép và thường phải** quay lại đỉnh cũ (ví dụ đồ thị hình sao: đi từ lá này sang lá khác phải qua tâm nhiều lần). Nếu đánh dấu `visited` theo đỉnh, BFS sẽ cấm những bước cần thiết.
- **Câu hỏi then chốt:** "đứng ở đỉnh `u`" chưa đủ mô tả tình hình. Hai lần đứng ở `u` với tập đỉnh đã ghé khác nhau là hai tình huống khác nhau. **Trạng thái thật** là cặp `(đỉnh hiện tại, tập đỉnh đã ghé)`.
- **Vì sao làm được:** n ≤ 12, nên tập đỉnh là một **bitmask** 12 bit, có 2¹² = 4096 tập. Tổng số trạng thái ≤ 12 · 4096 ≈ 49 000, rất nhỏ.
- **Vì sao BFS:** mỗi bước đi tốn đúng 1, nên BFS trên đồ thị trạng thái cho đường ngắn nhất. Trạng thái đích là bất kỳ `(u, mask)` nào có `mask` đủ mọi bit.
- **Điểm xuất phát tự do:** thay vì chạy BFS n lần, đưa **cả n trạng thái** `(v, {v})` vào hàng đợi ở khoảng cách 0. Đây là BFS **nhiều nguồn**; lần đầu chạm trạng thái đầy đủ chính là đáp án tối ưu trên mọi điểm xuất phát.
- Liên hệ: đây là phiên bản "đường đi Hamilton cho phép lặp", họ hàng của bài người du lịch (TSP); DP trên bitmask là công cụ chuẩn khi n nhỏ.

### Kiến thức cần có trước

- BFS theo từng tầng cho đường ngắn nhất trên đồ thị không trọng số, như trong [127. Word Ladder](#p0127).
- Thao tác bit: `1 << v`, `mask | (1 << v)`, kiểm tra `mask == (1 << n) - 1`.
- Ý tưởng "mở rộng trạng thái": thêm thông tin vào đỉnh để bài toán trở lại dạng BFS chuẩn.

### Ý tưởng và sơ đồ

Đồ thị hình sao `[[1, 2, 3], [0], [0], [0]]`: tâm 0, ba lá 1, 2, 3. Một đường tối ưu dài 4.

```mermaid
flowchart LR
    S1["(1, {1})"] -- "1" --> A["(0, {0,1})"]
    A -- "2" --> B["(2, {0,1,2})"]
    B -- "3" --> C["(0, {0,1,2})"]
    C -- "4" --> D(["(3, {0,1,2,3})<br/>đủ mọi đỉnh"])
```

Lưu ý `(0, {0,1})` và `(0, {0,1,2})` là **hai trạng thái khác nhau** dù cùng đứng ở đỉnh 0: đó là lý do ta được quay lại tâm.

Vòng BFS trên trạng thái:

```mermaid
flowchart TD
    I["Hàng đợi: (v, 1 << v) với mọi v<br/>steps = 0"] --> L["steps++<br/>xử lý cả tầng hiện tại"]
    L --> P["Lấy (u, mask)<br/>với mỗi w kề u"]
    P --> N["nmask = mask | (1 << w)"]
    N --> Q{"nmask đủ mọi bit?"}
    Q -- "Có" --> R(["Trả về steps"])
    Q -- "Không" --> S{"(w, nmask) đã thấy?"}
    S -- "Chưa" --> PUSH["Đánh dấu, đưa vào tầng sau"] --> P
    S -- "Rồi" --> P
```

### Các bước giải

1. Nếu chỉ có một đỉnh, trả về 0.
2. Tạo bảng `seen[n][2ⁿ]`; đưa mọi `(v, 1 << v)` vào hàng đợi và đánh dấu.
3. BFS theo tầng, đếm số tầng `steps`. Với mỗi trạng thái `(u, mask)` và đỉnh kề `w`, tính `nmask`.
4. Nếu `nmask` đầy đủ, trả về `steps`; nếu chưa thấy `(w, nmask)` thì đánh dấu và đưa vào hàng đợi.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n²): có n · 2ⁿ trạng thái, mỗi trạng thái xét tối đa n đỉnh kề.
- **Bộ nhớ:** O(n · 2ⁿ) cho bảng `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Khi BFS/DFS "bị kẹt" vì cần đi lại chỗ cũ, hãy hỏi: **trạng thái còn thiếu thông tin gì?** Thêm thông tin đó vào trạng thái.
- **Ràng buộc nhỏ (n ≤ 12, 15, 20) là gợi ý bitmask.** 2ⁿ · n² vẫn nhanh khi n ≤ 12.
- BFS nhiều nguồn: khi điểm bắt đầu tự do, cho mọi nguồn vào hàng đợi cùng lúc thay vì lặp n lần BFS.
- Bẫy: kiểm tra trạng thái đích ngay khi sinh ra (hoặc khi lấy ra) cho nhất quán với cách đếm `steps`; nhớ trường hợp n = 1 trả về 0.

### Bài nâng cao gợi ý

- [864. Shortest Path to Get All Keys](#p0864): BFS trên lưới với trạng thái `(ô, tập chìa đã có)`, cùng mẫu bitmask.
- [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943): DP bitmask kiểu người du lịch, có truy vết lời giải.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng `(ô, số lần phá còn lại)`.
- [841. Keys and Rooms](#p0841): phiên bản đơn giản chỉ hỏi có đến được mọi đỉnh không.

### Bài liên quan (cùng tag)

- [1494. Parallel Courses II](10-quy-hoach-dong.md#p1494) (Bit Manipulation, Bitmask, Dynamic Programming, Graph Theory)
- [3376. Minimum Time to Break Locks I](10-quy-hoach-dong.md#p3376) (Bit Manipulation, Bitmask, Breadth-First Search, Dynamic Programming)
- [3530. Maximum Profit from Valid Topological Order in DAG](10-quy-hoach-dong.md#p3530) (Bit Manipulation, Bitmask, Dynamic Programming, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Dynamic Programming, Graph Theory)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0851"></a>851. Loud and Rich

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/loud-and-rich/) · [Lời giải 4 ngôn ngữ](../../medium/0851-loud-and-rich/)

### Bài toán hỏi gì

Có `n` người, mỗi người một độ "ồn ào" khác nhau, và một danh sách sự thật dạng "người `a` giàu hơn người `b`" (không mâu thuẫn). Với mỗi người `x`, tìm người **ít ồn ào nhất** trong số những người chắc chắn giàu ít nhất bằng `x` (kể cả `x`).

### Cách nghĩ

- **Ngây thơ:** với mỗi `x`, chạy DFS ngược lên mọi người giàu hơn `x` rồi lấy người ít ồn nhất: O(n · (n + m)), lặp lại rất nhiều công việc.
- **Dịch sang đồ thị:** mỗi sự thật là cạnh có hướng `a → b` (giàu hơn → nghèo hơn). Vì các sự thật không mâu thuẫn nên đồ thị **không có chu trình** (DAG). "Chắc chắn giàu ít nhất bằng `x`" nghĩa là `x` hoặc bất kỳ ai có **đường đi** tới `x`.
- **Quan sát then chốt (cấu trúc con):** tập người giàu hơn `x` = hợp của `{a}` và tập người giàu hơn `a`, với mọi `a` có cạnh trực tiếp `a → x`. Vậy
  `answer[x] = người ít ồn nhất trong {x} ∪ {answer[a] : a → x}`.
  Đáp án của `x` chỉ phụ thuộc đáp án của những người ngay phía trên. Đây là **DP trên DAG**.
- **Thứ tự tính:** phải tính `answer[a]` trước `answer[x]`, tức theo **thứ tự topo** từ người giàu nhất xuống. Thuật toán Kahn cho đúng thứ tự đó mà không cần đệ quy: người có bậc vào 0 (không ai giàu hơn) xử lý trước, rồi "đẩy" ứng viên tốt nhất xuống các cạnh.
- Cách khác tương đương: DFS có ghi nhớ trên đồ thị ngược ("ai giàu hơn tôi"), tính `answer[x]` khi lần đầu cần tới.

### Kiến thức cần có trước

- Sắp xếp topo bằng thuật toán Kahn (bậc vào + hàng đợi), như trong [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).
- DP trên DAG: giá trị của một đỉnh tính từ các đỉnh đứng trước nó.
- Danh sách kề cho đồ thị có hướng.

### Ý tưởng và sơ đồ

Ví dụ nhỏ: sự thật `0 → 1`, `0 → 2`, `1 → 3`, `2 → 3`; độ ồn `quiet = [4, 0, 3, 2]`.

```mermaid
flowchart TD
    P0["Người 0<br/>quiet 4<br/>answer = 0"] --> P1["Người 1<br/>quiet 0<br/>answer = 1"]
    P0 --> P2["Người 2<br/>quiet 3<br/>answer = 2 (3 < 4)"]
    P1 --> P3["Người 3<br/>quiet 2<br/>answer = 1 (0 nhỏ nhất)"]
    P2 --> P3
```

Kết quả `[0, 1, 2, 1]`. Người 3 nhận ứng viên từ cả hai nhánh, chọn người 1 vì độ ồn 0.

Một bước của Kahn:

```mermaid
flowchart TD
    Q["Lấy a khỏi hàng đợi<br/>(mọi người giàu hơn a đã xong)"] --> E["Với mỗi b mà a → b"]
    E --> C{"quiet[answer[a]] < quiet[answer[b]]?"}
    C -- "Có" --> U["answer[b] = answer[a]"]
    C -- "Không" --> D["giữ nguyên"]
    U --> DEC["bậc vào của b giảm 1"]
    D --> DEC
    DEC --> Z{"bậc vào b = 0?"}
    Z -- "Có" --> PUSH["Đưa b vào hàng đợi"]
```

### Các bước giải

1. Dựng cạnh `a → b` cho mỗi sự thật, đếm bậc vào.
2. Khởi tạo `answer[x] = x` cho mọi `x`; đưa mọi người có bậc vào 0 vào hàng đợi.
3. Lấy `a` ra; với mỗi `b` kề: nếu `quiet[answer[a]] < quiet[answer[b]]` thì `answer[b] = answer[a]`; giảm bậc vào của `b`, bằng 0 thì đưa vào hàng đợi.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi đỉnh và mỗi cạnh được xử lý một lần.
- **Bộ nhớ:** O(n + m) cho danh sách kề và hàng đợi.

### Sau bài này bạn nên biết

- Câu hỏi "tốt nhất trong mọi tổ tiên/hậu duệ" trên DAG = **DP theo thứ tự topo**, gộp đáp án của các đỉnh kề trực tiếp.
- Hướng cạnh quyết định thứ tự: chọn hướng sao cho thông tin chảy từ đỉnh đã xong sang đỉnh chưa xong.
- Lưu **chỉ số người** trong `answer`, so sánh qua `quiet[...]`; đừng lưu độ ồn rồi mất dấu là ai.
- DFS ghi nhớ và Kahn là hai cách viết của cùng một DP; Kahn tránh tràn ngăn xếp đệ quy khi đồ thị sâu.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): thuật toán Kahn để phát hiện chu trình.
- [329. Longest Increasing Path in a Matrix](#p0329): DP trên DAG ẩn trong lưới, DFS có ghi nhớ.
- [802. Find Eventual Safe States](#p0802): phân tích đồ thị có hướng theo thứ tự topo ngược.
- [1857. Largest Color Value in a Directed Graph](#p1857): DP theo thứ tự topo với nhiều giá trị mỗi đỉnh.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [207. Course Schedule](#p0207) (Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Graph Theory, Topological Sort)
- [2050. Parallel Courses III](#p2050) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)

---

## <a id="p0854"></a>854. K-Similar Strings

**Độ khó:** Khó · **Tag:** Hash Table, String, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/k-similar-strings/) · [Lời giải 4 ngôn ngữ](../../hard/0854-k-similar-strings/)

### Bài toán hỏi gì

Cho hai chuỗi là hoán vị chữ cái của nhau (chỉ gồm `a` tới `f`, dài tối đa 20). Tìm số lần **đổi chỗ hai ký tự** ít nhất trong chuỗi thứ nhất để biến nó thành chuỗi thứ hai.

### Cách nghĩ

- **Nếu mọi ký tự khác nhau:** đây là bài hoán vị, đáp án là `n - số chu trình`. Nhưng ở đây ký tự **lặp lại**, nên không xác định được duy nhất "ký tự này phải đi đâu"; cách ghép khác nhau tạo ra số chu trình khác nhau. Không có công thức đơn giản.
- **Mô hình đồ thị:** mỗi chuỗi là một đỉnh, mỗi phép đổi chỗ là một cạnh trọng số 1. Số lần đổi ít nhất = đường đi ngắn nhất từ `s1` tới `s2` → **BFS**.
- **Vấn đề:** mỗi chuỗi có tới 190 phép đổi, đồ thị quá lớn. Cần **cắt tỉa** mà vẫn giữ tối ưu:
  - **Sửa vị trí sai đầu tiên.** Gọi `i` là vị trí đầu tiên mà `cur[i] != s2[i]`. Lời giải nào cũng phải đưa đúng chữ về `i` lúc nào đó, và thứ tự các phép đổi không làm thay đổi số lượng, nên ta có quyền sửa `i` ngay bây giờ.
  - **Chỉ lấy chữ từ vị trí cũng đang sai.** Chữ đúng `s2[i]` phải đến từ `j > i` với `cur[j] == s2[i]`. Nếu `cur[j]` đã đúng chỗ (`cur[j] == s2[j]`), lấy nó đi chỉ tạo thêm một lỗi mới, không bao giờ có lợi.
- Sau cắt tỉa, mỗi đỉnh chỉ phân nhánh theo vài `j` hữu ích, và tập `seen` ngăn mở rộng một chuỗi hai lần. BFS vẫn cần thiết vì **chọn `j` nào** ảnh hưởng tới số chu trình còn lại; BFS thử hết và dừng ở tầng nông nhất.

### Kiến thức cần có trước

- BFS theo tầng trên đồ thị trạng thái ẩn, như trong [127. Word Ladder](#p0127).
- Phân tích chu trình của hoán vị: số lần đổi chỗ tối thiểu để sắp xếp là `n - số chu trình`.
- Bảng băm/tập hợp chuỗi để đánh dấu trạng thái đã thăm.

### Ý tưởng và sơ đồ

Ví dụ `s1 = "abc"`, `s2 = "bca"`:

```mermaid
flowchart TD
    S["'abc'<br/>vị trí sai đầu: 0, cần 'b'"] -- "đổi 0 với 1" --> A["'bac'<br/>vị trí sai đầu: 1, cần 'c'"]
    A -- "đổi 1 với 2" --> B(["'bca' = s2<br/>2 lần đổi"])
```

Ở bước đầu chỉ có một ứng viên `j = 1` vì chỉ có một chữ `b` ở vị trí sai. Khi chữ lặp lại, có thể có nhiều nhánh:

```mermaid
flowchart TD
    C["Chuỗi cur ở tầng k"] --> I["i = vị trí sai đầu tiên"]
    I --> J["Với j > i"]
    J --> Q{"cur[j] == s2[i]<br/>và cur[j] != s2[j]?"}
    Q -- "Không" --> J
    Q -- "Có" --> SW["Đổi i, j → chuỗi mới"]
    SW --> D{"bằng s2?"}
    D -- "Có" --> R(["Trả về k + 1"])
    D -- "Không, chưa thấy" --> PUSH["Đưa vào tầng k + 1"]
```

### Các bước giải

1. Nếu hai chuỗi bằng nhau, trả về 0.
2. BFS từ `s1` theo từng tầng, đếm tầng là số lần đổi.
3. Với mỗi chuỗi trong tầng, tìm `i` đầu tiên sai.
4. Với mỗi `j > i` thỏa `cur[j] == s2[i]` và `cur[j] != s2[j]`: đổi chỗ; nếu được `s2` thì trả về số tầng, ngược lại đưa vào tầng sau nếu chưa thấy.

### Độ phức tạp

- **Thời gian:** trường hợp xấu nhất vẫn là hàm mũ, nhưng nhờ cắt tỉa, với độ dài 20 và 6 chữ cái số chuỗi được thăm nhỏ; mỗi lần mở rộng tốn O(n²) để quét và dựng chuỗi.
- **Bộ nhớ:** tỉ lệ với số chuỗi đã thăm.

### Sau bài này bạn nên biết

- BFS trên không gian trạng thái lớn chỉ khả thi khi **cắt tỉa bằng lập luận tối ưu**: chỉ sinh những bước mà một lời giải tối ưu nào đó chắc chắn dùng.
- Mẹo "**cố định vị trí sai đầu tiên**" loại bỏ việc thử nhiều thứ tự tương đương, rất hay dùng trong bài đổi chỗ/sắp xếp.
- Khi phần tử lặp lại, công thức chu trình của hoán vị không còn dùng trực tiếp; cần tìm kiếm hoặc phân rã thêm.
- Có thể thay BFS bằng DFS quay lui có cận (dừng khi số bước vượt kỷ lục) với cùng quy tắc cắt tỉa.

### Bài nâng cao gợi ý

- [765. Couples Holding Hands](11-tham-lam.md#p0765): đổi chỗ ít nhất, giải bằng đếm chu trình hoặc tham lam.
- [752. Open the Lock](#p0752): BFS trên không gian trạng thái chuỗi với tập cấm.
- [773. Sliding Puzzle](#p0773): BFS trên trạng thái bảng, mã hóa bảng thành chuỗi.
- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái mở rộng bằng bitmask.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](#p0126) (Breadth-First Search, Hash Table, String)
- [127. Word Ladder](#p0127) (Breadth-First Search, Hash Table, String)
- [433. Minimum Genetic Mutation](#p0433) (Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Hash Table, String)
- [752. Open the Lock](#p0752) (Breadth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Breadth-First Search, Hash Table, String)

---

## <a id="p0864"></a>864. Shortest Path to Get All Keys

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-to-get-all-keys/) · [Lời giải 4 ngôn ngữ](../../hard/0864-shortest-path-to-get-all-keys/)

### Bài toán hỏi gì

Trên một lưới có tường, một ô xuất phát, tối đa sáu chìa khóa (chữ thường) và các ổ khóa tương ứng (chữ hoa), tìm số bước di chuyển ít nhất để nhặt đủ mọi chìa khóa. Chỉ đi vào ô ổ khóa khi đã có chìa của nó. Không làm được thì trả về `-1`.

### Cách nghĩ

- **Phản xạ đầu tiên:** đường đi ngắn nhất trên lưới, mỗi bước chi phí 1, là BFS. Nhưng BFS thường đánh dấu mỗi **ô** chỉ thăm một lần, và điều đó sai ở đây.
- **Vì sao sai?** Sau khi nhặt chìa `a`, một ổ `A` trước đó chặn đường giờ đã mở. Có thể ta phải **quay lại** chính những ô đã đi qua để tới ổ đó. Ô đã thăm "không có chìa" và ô đó "có chìa a" là hai tình huống khác nhau.
- **Câu hỏi then chốt:** trạng thái thật sự của bài toán gồm những gì? Vị trí **và** tập chìa đang giữ. Với tối đa 6 chìa, tập chìa là một **bitmask** 6 bit (64 giá trị). Không gian trạng thái `m * n * 64` chỉ khoảng 57 600, BFS thoải mái.
- BFS trên trạng thái `(hàng, cột, mask)` vẫn đảm bảo: trạng thái đầu tiên có `mask` đủ mọi chìa được lấy ra ở đúng số bước nhỏ nhất.

### Kiến thức cần có trước

- BFS trên lưới: [200. Number of Islands](#p0200), [542. 01 Matrix](#p0542).
- Bitmask: bật bit bằng `|`, kiểm tra bit bằng `>>` và `&`: [78. Subsets](09-quay-lui.md#p0078).
- Ý tưởng "mở rộng trạng thái" khi vị trí thôi chưa đủ mô tả tình huống: [752. Open the Lock](#p0752).

### Ý tưởng và sơ đồ

Xử lý một bước đi sang ô hàng xóm:

```mermaid
flowchart TD
    S["Lấy trạng thái (r, c, mask)"] --> W{"mask đủ mọi chìa?"}
    W -- "Có" --> R(["Trả về số bước"])
    W -- "Không" --> N["Xét ô hàng xóm"]
    N --> X{"Ra ngoài hoặc là tường?"}
    X -- "Có" --> SKIP["Bỏ qua"]
    X -- "Không" --> L{"Ổ khóa mà chưa có chìa?"}
    L -- "Có" --> SKIP
    L -- "Không" --> K["Nếu là chìa: mask mới = mask | bit"]
    K --> V{"(ô, mask mới) đã thăm?"}
    V -- "Chưa" --> Q["Đánh dấu, đưa vào hàng đợi"]
```

Ví dụ một hàng `@Aa`: ô `A` bị khóa và chìa `a` lại nằm sau nó, nên không trạng thái nào tới được `a`: hàng đợi cạn và kết quả là `-1`. Còn với một hàng `bA@a` (xuất phát ở cột 2), đường ngắn nhất buộc phải đi qua ô xuất phát hai lần, với hai mask khác nhau:

```mermaid
flowchart LR
    A["(0,2) mask 00<br/>ổ A bên trái đang khóa"] --> B["(0,3) nhặt a<br/>mask 01"]
    B --> C["(0,2) mask 01<br/>cùng ô, trạng thái mới"]
    C --> D["(0,1) qua ổ A<br/>vì đã có a"]
    D --> E(["(0,0) nhặt b, mask 11<br/>4 bước"])
```

Nếu đánh dấu theo ô, bước thứ hai vào `(0,2)` sẽ bị chặn và ta kết luận sai là `-1`.

### Các bước giải

1. Quét lưới: tìm `@`, lập `allKeys` là mask của mọi chìa có trên lưới.
2. BFS từ `(start, 0)` với bảng `seen[r][c][mask]`, xử lý theo tầng để đếm bước.
3. Lấy ra một trạng thái: nếu `mask == allKeys` thì trả về số bước hiện tại.
4. Với bốn hướng: bỏ qua ô ngoài lưới, tường, ổ khóa chưa có chìa; gặp chìa thì bật bit; đưa trạng thái mới chưa thăm vào hàng đợi.
5. Hàng đợi cạn thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(m * n * 2^K) trạng thái, mỗi trạng thái thử 4 hướng (`K ≤ 6` là số chìa).
- **Bộ nhớ:** O(m * n * 2^K) cho bảng đã thăm.

### Sau bài này bạn nên biết

- Nếu "đi lại chỗ cũ" có thể có ích, nghĩa là vị trí **chưa phải** toàn bộ trạng thái. Hãy tự hỏi: thông tin nào khác quyết định tương lai? Đưa nó vào trạng thái.
- Tập con nhỏ (≤ 20 phần tử) nên được mã hóa bằng bitmask: so sánh, băm và lưu đều rẻ.
- Đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh nhân bản trạng thái.

### Bài nâng cao gợi ý

- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái (đỉnh, tập đỉnh đã thăm), cùng khuôn bitmask.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): thêm "số lần phá tường còn lại" vào trạng thái BFS.
- [773. Sliding Puzzle](#p0773): cả bàn cờ là một trạng thái BFS.

### Bài liên quan (cùng tag)

- [1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](#p1284) (Array, Bit Manipulation, Breadth-First Search, Matrix)
- [3568. Minimum Moves to Clean the Classroom](#p3568) (Array, Bit Manipulation, Breadth-First Search, Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)

---

## <a id="p0882"></a>882. Reachable Nodes In Subdivided Graph

**Độ khó:** Khó · **Tag:** Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/) · [Lời giải 4 ngôn ngữ](../../hard/0882-reachable-nodes-in-subdivided-graph/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng; mỗi cạnh được "chia nhỏ" bằng cách chèn thêm một số nút mới vào giữa, biến cạnh thành một chuỗi. Xuất phát từ nút 0 và được đi tối đa `maxMoves` bước, hỏi có bao nhiêu nút (cả nút gốc lẫn nút mới) có thể tới được.

### Cách nghĩ

- **Ngây thơ:** dựng thật đồ thị đã chia nhỏ rồi BFS từ nút 0. Mỗi cạnh có thể chèn tới 10^4 nút, với 10^4 cạnh là tới 10^8 nút: quá tốn bộ nhớ và thời gian.
- **Quan sát 1:** một cạnh có `cnt` nút chèn chỉ là **một đường đi dài `cnt + 1`** giữa hai đầu mút. Với các nút gốc, bài toán trở thành "khoảng cách ngắn nhất từ 0 trên đồ thị có trọng số": đúng việc của **Dijkstra**. Nút gốc tới được khi `dist <= maxMoves`.
- **Quan sát 2:** các nút mới nằm trên cạnh, và chỉ có thể đi vào từ một trong hai đầu. Từ đầu `u` còn dư `maxMoves - dist[u]` bước (nếu âm hoặc không tới được thì là 0), nên đi sâu vào cạnh được bấy nhiêu nút; tương tự từ đầu `v`.
- Hai lần đi vào có thể **chồng lên nhau** ở giữa cạnh, nhưng tổng không thể vượt số nút trên cạnh. Vậy mỗi cạnh đóng góp `min(cnt, fromU + fromV)`.
- Ta không cần biết robot đi đường nào cụ thể; chỉ cần khoảng cách ngắn nhất tới hai đầu mút là đủ để đếm.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên, xem [743. Network Delay Time](#p0743).
- Biểu diễn đồ thị bằng danh sách kề có trọng số.

### Ý tưởng và sơ đồ

Một cạnh `u – v` với `cnt = 5` nút chèn, nếu từ `u` còn dư 3 bước và từ `v` còn dư 4 bước:

```mermaid
flowchart LR
    U(["u"]) --- A["1"] --- B["2"] --- C["3"] --- D["4"] --- E["5"] --- V(["v"])
    NU["Từ u: tới được 1, 2, 3"] -.-> C
    NV["Từ v: tới được 5, 4, 3, 2"] -.-> B
```

Hai phía cộng lại là 7 nhưng cạnh chỉ có 5 nút, nên cạnh này đóng góp `min(5, 3 + 4) = 5`.

Toàn bộ quy trình:

```mermaid
flowchart TD
    G["Cạnh (u, v, cnt) → trọng số cnt + 1"] --> DJ["Dijkstra từ nút 0 → dist[]"]
    DJ --> C1["Đếm nút gốc có dist ≤ maxMoves"]
    DJ --> C2["Mỗi cạnh: fromU = max(0, maxMoves - dist[u])<br/>fromV = max(0, maxMoves - dist[v])"]
    C2 --> C3["Cộng min(cnt, fromU + fromV)"]
    C1 --> R(["Tổng = kết quả"])
    C3 --> R
```

Ví dụ: cạnh `(0, 1, 10)`, `(0, 2, 1)`, `(1, 2, 2)`, `maxMoves = 6`. Dijkstra cho `dist = [0, 5, 2]` (đi 0 → 2 → 1 dài 2 + 3 = 5). Ba nút gốc đều tới được. Cạnh `(0, 1)`: `min(10, 6 + 1) = 7`; cạnh `(0, 2)`: `min(1, 6 + 4) = 1`; cạnh `(1, 2)`: `min(2, 1 + 4) = 2`. Tổng `3 + 7 + 1 + 2 = 13`.

### Các bước giải

1. Dựng danh sách kề, mỗi cạnh trọng số `cnt + 1`.
2. Chạy Dijkstra từ nút 0, bỏ qua phần tử cũ trong heap (`d > dist[u]`).
3. Đếm nút gốc có `dist <= maxMoves`.
4. Với mỗi cạnh, cộng `min(cnt, fromU + fromV)`.

### Độ phức tạp

- **Thời gian:** O(E log V) cho Dijkstra, cộng O(E) cho lượt đếm trên cạnh.
- **Bộ nhớ:** O(V + E).

### Sau bài này bạn nên biết

- Một chuỗi nút trung gian không có rẽ nhánh có thể **nén thành một cạnh có trọng số**: đừng dựng đồ thị khổng lồ.
- Tách bài đếm thành hai phần: phần trên đỉnh (dùng khoảng cách) và phần trên cạnh (dùng số bước dư từ hai đầu).
- Bẫy: hai phía đi vào một cạnh có thể chồng nhau, phải lấy `min` với số nút trên cạnh; nút không tới được có số bước dư là 0, không phải âm.
- Tổng `fromU + fromV` có thể tới 2·10^9, vượt `int` trong C#: dùng `long`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản, tìm thời gian lan truyền tới mọi nút.
- [787. Cheapest Flights Within K Stops](#p0787): đường đi ngắn nhất có thêm ràng buộc số bước.
- [1631. Path With Minimum Effort](#p1631): Dijkstra trên lưới với hàm chi phí khác tổng.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kèm đếm số đường đi ngắn nhất.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p0886"></a>886. Possible Bipartition

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/possible-bipartition/) · [Lời giải 4 ngôn ngữ](../../medium/0886-possible-bipartition/)

### Bài toán hỏi gì

Có `n` người, một số cặp người không ưa nhau nên không được ở chung nhóm. Hỏi có thể chia tất cả thành **hai nhóm** sao cho không cặp nào như vậy chung một nhóm hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia hai nhóm, `2^n` khả năng. Vô vọng với `n` tới 2000.
- **Mô hình hóa:** mỗi người là một đỉnh, mỗi cặp "không ưa" là một cạnh. Chia hai nhóm hợp lệ chính là **tô hai màu** sao cho mọi cạnh nối hai màu khác nhau, tức là hỏi đồ thị có **hai phía (bipartite)** không.
- **Quan sát then chốt:** trong một thành phần liên thông, màu bị **ép buộc**. Khi đã chọn màu cho một người, mọi người kề phải mang màu kia, người kề của họ lại phải mang màu ban đầu, ... Không có lựa chọn nào cần quay lui.
- Vì vậy chỉ cần lan màu bằng BFS (hoặc DFS). Nếu gặp một cạnh mà hai đầu cùng màu, đồ thị có **chu trình lẻ**, không thể chia được.
- Các thành phần độc lập với nhau, nên mỗi thành phần chọn màu khởi đầu tùy ý.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS/DFS trên đồ thị, xử lý nhiều thành phần liên thông ([200. Number of Islands](#p0200) là bài luyện tốt).
- Khái niệm đồ thị hai phía và chu trình lẻ.

### Ý tưởng và sơ đồ

Với `n = 4`, các cặp `(1,2), (1,3), (2,4)`: tô 1 màu A, lan ra 2 và 3 màu B, 4 kề 2 nên màu A. Không mâu thuẫn, trả về đúng.

```mermaid
flowchart LR
    P1["1: màu A"] --- P2["2: màu B"]
    P1 --- P3["3: màu B"]
    P2 --- P4["4: màu A"]
```

Với tam giác `(1,2), (2,3), (1,3)`: 1 màu A, 2 và 3 cùng màu B, nhưng 2 và 3 lại kề nhau: mâu thuẫn.

```mermaid
flowchart TD
    U["Lấy u khỏi hàng đợi"] --> V["Xét từng v kề u"]
    V --> Q{"color[v] == color[u]?"}
    Q -- "Có" --> F(["Không chia được"])
    Q -- "Không" --> Q2{"v chưa tô?"}
    Q2 -- "Có" --> T["color[v] = -color[u]<br/>đưa v vào hàng đợi"]
    Q2 -- "Không" --> N["Bỏ qua"]
```

### Các bước giải

1. Dựng danh sách kề từ các cặp không ưa nhau (cạnh vô hướng).
2. Mảng `color` khởi tạo 0 (chưa tô); dùng `1` và `-1` cho hai nhóm.
3. Với mỗi người chưa tô: tô `1`, chạy BFS. Mỗi đỉnh kề cùng màu thì trả về sai; chưa tô thì tô màu ngược lại và đưa vào hàng đợi.
4. Tô xong mọi thành phần mà không mâu thuẫn thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n + m) với m là số cặp: mỗi đỉnh vào hàng đợi một lần, mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(n + m) cho danh sách kề, mảng màu và hàng đợi.

### Sau bài này bạn nên biết

- "Chia thành hai nhóm với ràng buộc khác nhóm" gần như luôn là **kiểm tra đồ thị hai phía**.
- Một đồ thị là hai phía **khi và chỉ khi** không có chu trình lẻ.
- Đừng quên các thành phần không liên thông: phải khởi động BFS từ mọi đỉnh chưa tô.
- Cách thay thế: Union-Find, gộp tất cả người mà `u` ghét vào cùng một tập, rồi kiểm tra `u` không nằm chung tập với họ.

### Bài nâng cao gợi ý

- [785. Is Graph Bipartite?](#p0785): cùng bài toán nhưng đồ thị cho sẵn dạng danh sách kề.
- [1042. Flower Planting With No Adjacent](#p1042): tô màu với bốn màu, bậc đỉnh nhỏ nên tham lam là đủ.
- [990. Satisfiability of Equality Equations](#p0990): ràng buộc "bằng / khác" giải bằng Union-Find.

### Bài liên quan (cùng tag)

- [785. Is Graph Bipartite?](#p0785) (Bipartite Graph, Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory, Union-Find)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0909"></a>909. Snakes and Ladders

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/snakes-and-ladders/) · [Lời giải 4 ngôn ngữ](../../medium/0909-snakes-and-ladders/)

### Bài toán hỏi gì

Bàn cờ `n × n` được đánh số từ 1 tới `n²`, bắt đầu ở góc dưới bên trái và đổi chiều sau mỗi hàng (kiểu "zíc zắc"). Một số ô có rắn hoặc thang đưa ta tới ô khác. Mỗi lượt gieo xúc xắc đi 1 tới 6 bước; nếu dừng ở ô có rắn/thang thì bắt buộc đi theo, nhưng chỉ đi **một lần** (không nối tiếp sang rắn/thang ở ô đích). Tìm số lượt ít nhất để từ ô 1 tới ô `n²`, hoặc −1 nếu không thể.

### Cách nghĩ

- **Nhận diện:** "số lượt ít nhất", mỗi lượt có chi phí như nhau, trạng thái là "đang đứng ở ô nào". Đây là **đường đi ngắn nhất trên đồ thị không trọng số**, công cụ chuẩn là **BFS**.
- Đồ thị: đỉnh là các ô `1..n²`; từ ô `s` có cạnh tới `s+1 .. s+6`, mỗi ô đích nếu có rắn/thang thì cạnh được "bẻ" sang ô đích của rắn/thang.
- Vì sao không cần DP hay Dijkstra? Rắn cho phép đi lùi nên đồ thị có chu trình (DP theo thứ tự ô không đúng), còn mọi cạnh cùng chi phí 1 nên BFS đã đủ và nhanh hơn Dijkstra.
- **Phần khó thật sự là đổi số ô sang tọa độ:** hàng tính từ dưới lên, và hàng thứ lẻ (tính từ dưới, bắt đầu từ 0) chạy từ phải sang trái. Viết riêng một hàm cho việc này và kiểm tra kỹ.
- **Bẫy "không nối tiếp":** nếu thang đưa tới một ô có thang khác, ta **không** đi tiếp. Chỉ đọc giá trị của ô vừa gieo tới, không đọc ô đích.

### Kiến thức cần có trước

- BFS và tính chất "lần đầu chạm tới là khoảng cách ngắn nhất" trên đồ thị không trọng số.
- Chuyển đổi chỉ số một chiều sang hai chiều bằng phép chia và chia lấy dư.
- Duyệt ma trận theo kiểu zíc zắc ([6. Zigzag Conversion](04-xu-ly-chuoi.md#p0006) cũng luyện kiểu ánh xạ chỉ số này).

### Ý tưởng và sơ đồ

Ánh xạ số ô `s` (bắt đầu từ 1) sang `board[row][col]`:

```mermaid
flowchart TD
    S["Ô s"] --> RC["r = (s − 1) / n<br/>c = (s − 1) % n"]
    RC --> ROW["row = n − 1 − r<br/>(hàng tính từ dưới)"]
    RC --> Q{"r chẵn?"}
    Q -- "Có" --> C1["col = c (trái sang phải)"]
    Q -- "Không" --> C2["col = n − 1 − c (phải sang trái)"]
```

Một bước mở rộng của BFS từ ô `s`:

```mermaid
flowchart TD
    D["Lấy ô s khỏi hàng đợi"] --> L["Với mỗi next từ s+1 tới min(s+6, n²)"]
    L --> J{"board tại next khác −1?"}
    J -- "Có" --> T["đích = giá trị đó<br/>(không đi tiếp lần nữa)"]
    J -- "Không" --> U["đích = next"]
    T --> V{"đích chưa thăm?"}
    U --> V
    V -- "Có" --> P["moves[đích] = moves[s] + 1<br/>đưa vào hàng đợi"]
```

Với bàn cờ trống `n = 3`: từ ô 1 gieo 6 tới ô 7, rồi gieo 2 tới ô 9, đáp án 2.

### Các bước giải

1. Viết hàm `cell(s)` trả về `board[row][col]` theo công thức trên.
2. Khởi tạo `moves[1] = 0`, các ô khác −1, hàng đợi chứa ô 1.
3. Lấy ô `s` khỏi hàng đợi; nếu `s = n²` thì trả về `moves[s]`.
4. Với mỗi `next` từ `s + 1` tới `min(s + 6, n²)`: tính ô đích (theo rắn/thang nếu có); nếu chưa thăm thì gán khoảng cách và đưa vào hàng đợi.
5. Hàng đợi rỗng mà chưa tới đích: trả về −1.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô vào hàng đợi một lần, mỗi ô có tối đa 6 cạnh.
- **Bộ nhớ:** O(n²) cho mảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- "Ít bước nhất, mỗi bước như nhau" → nghĩ ngay tới BFS trên **đồ thị trạng thái**, kể cả khi đề không nói tới đồ thị.
- Tách phần **ánh xạ chỉ số** thành hàm riêng; đa số lỗi của bài này nằm ở đó chứ không ở BFS.
- Đánh dấu đã thăm **lúc đưa vào hàng đợi**, không phải lúc lấy ra, để tránh đẩy một ô nhiều lần.
- Đọc kỹ luật chơi: ô bắt đầu và ô đích không có rắn/thang, và rắn/thang không nối tiếp nhau.

### Bài nâng cao gợi ý

- [752. Open the Lock](#p0752): BFS trên không gian trạng thái của ổ khóa, có các trạng thái cấm.
- [127. Word Ladder](#p0127): BFS trên đồ thị ngầm giữa các từ, mỗi bước đổi một chữ cái.
- [1345. Jump Game IV](#p1345): BFS với các cạnh "nhảy" tới mọi vị trí cùng giá trị, cần xóa cạnh sau khi dùng để giữ O(n).

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p0924"></a>924. Minimize Malware Spread

**Độ khó:** Khó · **Tag:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-malware-spread/) · [Lời giải 4 ngôn ngữ](../../hard/0924-minimize-malware-spread/)

### Bài toán hỏi gì

Một mạng máy được cho bằng ma trận kề, một số máy nhiễm mã độc từ đầu; mã độc lan sang mọi máy nối với máy nhiễm. Được phép gỡ **một** máy khỏi danh sách nhiễm ban đầu (máy đó vẫn ở trong mạng và có thể bị lây lại). Chọn máy để số máy nhiễm cuối cùng ít nhất; nếu hòa thì chọn chỉ số nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi máy trong danh sách, gỡ nó rồi mô phỏng lây lan bằng BFS/DFS, đếm số máy nhiễm. Chi phí O(|initial| · n²), với n = 300 vẫn chạy được nhưng không cho thấy bản chất.
- **Câu hỏi then chốt:** mã độc lan tới đâu? Tới **toàn bộ thành phần liên thông** chứa một máy nhiễm. Vậy kết quả chỉ phụ thuộc: mỗi thành phần có **bao nhiêu** máy nhiễm ban đầu.
- Gỡ máy `u` (máy vẫn ở lại mạng):
  - Nếu thành phần của `u` còn máy nhiễm khác, thành phần vẫn nhiễm hết, `u` cũng bị lây lại: **không cứu được ai**.
  - Nếu `u` là máy nhiễm **duy nhất** trong thành phần, cả thành phần được cứu: lợi ích bằng **kích thước thành phần**.
- Vậy bài toán thành: tìm thành phần liên thông (hợp nhất tập hợp hoặc DFS), đếm kích thước và số máy nhiễm của mỗi thành phần, chọn máy "một mình" trong thành phần lớn nhất. Nếu không có máy nào "một mình", không cứu được gì, trả về chỉ số nhỏ nhất.

### Kiến thức cần có trước

- Thành phần liên thông, DFS/BFS trên ma trận kề ([547. Number of Provinces](#p0547)).
- Cấu trúc hợp nhất tập hợp (Union-Find) với nén đường đi.

### Ý tưởng và sơ đồ

Ví dụ: thành phần {0, 1} chứa hai máy nhiễm, thành phần {2, 3, 4} chứa đúng một máy nhiễm là 4.

```mermaid
flowchart LR
    subgraph T1["Thành phần A: 2 máy nhiễm"]
        N0["0 (nhiễm)"] --- N1["1 (nhiễm)"]
    end
    subgraph T2["Thành phần B: 1 máy nhiễm"]
        N4["4 (nhiễm)"] --- N2["2"]
        N2 --- N3["3"]
    end
```

Gỡ máy 0 không cứu được gì (máy 1 vẫn lây lại cho 0); gỡ máy 4 cứu cả 3 máy của B. Đáp án là 4.

Quy tắc chọn:

```mermaid
flowchart TD
    S["Với mỗi u trong initial, xét theo thứ tự tăng"] --> Q{"infected[gốc của u] == 1?"}
    Q -- "Không" --> K["Gỡ u không cứu ai"]
    Q -- "Có" --> L{"size[gốc] > best?"}
    L -- "Có" --> U["best = size, answer = u"]
    L -- "Không" --> K
    K --> F(["Nếu không ai đủ điều kiện:<br/>answer = min(initial)"])
    U --> F
```

### Các bước giải

1. Hợp nhất mọi cặp `i < j` có `graph[i][j] = 1`.
2. Đếm `size[gốc]` cho mọi nút và `infected[gốc]` cho các nút trong `initial`.
3. Đặt `answer = min(initial)`, `best = 0`. Duyệt `initial` đã sắp xếp; nút có `infected[gốc] = 1` và `size[gốc] > best` thì cập nhật.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n)), chủ yếu do đọc ma trận kề.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Trong bài lây lan trên đồ thị vô hướng, đơn vị suy nghĩ là **thành phần liên thông**, không phải từng nút.
- "Gỡ khỏi danh sách" khác "xóa khỏi mạng": ở đây máy vẫn bị lây lại, nên chỉ máy nhiễm **duy nhất** của thành phần mới có giá trị.
- Xử lý hòa bằng cách duyệt theo chỉ số tăng và chỉ cập nhật khi **lớn hơn hẳn**; đừng quên trường hợp không ai cứu được gì.

### Bài nâng cao gợi ý

- [928. Minimize Malware Spread II](#p0928): máy bị xóa hẳn khỏi mạng, phải xét thành phần của các máy sạch.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông trên ma trận kề, bài nền.
- [684. Redundant Connection](#p0684): dùng Union-Find để phát hiện cạnh tạo chu trình.

### Bài liên quan (cùng tag)

- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [3493. Properties Graph](#p3493) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p0928"></a>928. Minimize Malware Spread II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-malware-spread-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0928-minimize-malware-spread-ii/)

### Bài toán hỏi gì

Cùng mạng máy và luật lây lan như bài 924, nhưng lần này máy được chọn bị **xóa hẳn** khỏi mạng cùng mọi kết nối của nó. Chọn máy trong danh sách nhiễm ban đầu để sau khi xóa, số máy nhiễm cuối cùng ít nhất; hòa thì chọn chỉ số nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi máy `u` trong danh sách, xóa `u` rồi chạy BFS từ các máy nhiễm còn lại để đếm. Chi phí O(|initial| · n²), chạy được với n = 300, nhưng hãy tìm cấu trúc của bài.
- **Vì sao cách của [924. Minimize Malware Spread](#p0924) không còn đúng?** Xóa một máy có thể **cắt đứt** đường lây. Một thành phần liên thông có hai máy nhiễm vẫn có thể được cứu một phần nếu máy bị xóa là "cửa ngõ" duy nhất dẫn tới một nhóm máy sạch.
- **Đổi góc nhìn: nhìn từ phía máy sạch.** Bỏ hết các máy nhiễm đi, các máy **sạch** chia thành những **thành phần sạch** (chỉ dùng cạnh giữa hai máy sạch). Mỗi thành phần sạch sẽ bị nhiễm bởi mọi máy nhiễm **kề** với nó.
  - Nếu chỉ **một** máy nhiễm `u` kề với thành phần sạch đó, xóa `u` thì cả thành phần được cứu.
  - Nếu có từ hai máy nhiễm trở lên kề với nó, xóa một máy vẫn còn máy khác lây vào: không cứu được.
- Vậy lợi ích của việc xóa `u` = tổng kích thước các thành phần sạch mà **chỉ mình `u`** chạm tới. Chọn `u` có lợi ích lớn nhất.
- Vì sao chỉ cần xét đường đi qua máy sạch? Một máy sạch bị nhiễm khi có đường từ một máy nhiễm tới nó; lấy máy nhiễm **cuối cùng** trên đường đó, đoạn còn lại chỉ đi qua máy sạch. Nên "bị lây bởi `w`" đúng bằng "`w` kề với thành phần sạch chứa nó".

### Kiến thức cần có trước

- Bài [924. Minimize Malware Spread](#p0924) và tư duy theo thành phần liên thông.
- Union-Find hoặc DFS trên **đồ thị con** (chỉ một tập đỉnh được giữ lại).
- Dùng tập hợp để không đếm trùng một thành phần nhiều lần cho cùng một máy.

### Ý tưởng và sơ đồ

Ví dụ đường thẳng `0 - 1 - 2 - 3 - 4`, máy nhiễm là 0 và 2. Thành phần sạch: {1} và {3, 4}.

```mermaid
flowchart LR
    N0["0 (nhiễm)"] --- N1["1"]
    N1 --- N2["2 (nhiễm)"]
    N2 --- N3["3"]
    N3 --- N4["4"]
```

- Thành phần {1} kề với cả 0 và 2: không ai cứu được nó.
- Thành phần {3, 4} chỉ kề với 2: xóa 2 cứu được 2 máy.
- Xóa 0 không cứu được gì. Đáp án: 2.

Quy trình tổng quát:

```mermaid
flowchart TD
    A["Đánh dấu máy nhiễm ban đầu"] --> B["Union-Find chỉ trên máy sạch<br/>đếm size của từng thành phần sạch"]
    B --> C["Với mỗi máy nhiễm u:<br/>tập các thành phần sạch kề u"]
    C --> D["spreaders[r] = số máy nhiễm kề thành phần r"]
    D --> E["saved(u) = tổng size[r]<br/>với r kề u và spreaders[r] == 1"]
    E --> F(["Chọn u có saved lớn nhất,<br/>hòa thì chỉ số nhỏ nhất"])
```

### Các bước giải

1. Đánh dấu các máy trong `initial`.
2. Hợp nhất `i`, `j` khi cả hai đều sạch và `graph[i][j] = 1`; đếm kích thước mỗi thành phần sạch.
3. Với mỗi máy nhiễm `u`, lập tập gốc của các láng giềng sạch; tăng `spreaders[gốc]` một lần cho mỗi gốc trong tập.
4. Duyệt `initial` theo thứ tự tăng, tính `saved(u)`; giữ máy có `saved` lớn hơn hẳn giá trị tốt nhất hiện tại (khởi tạo `best = -1` để máy nhỏ nhất được chọn khi mọi `saved` bằng 0).

### Độ phức tạp

- **Thời gian:** O(n² · α(n)), đọc ma trận kề và hợp nhất.
- **Bộ nhớ:** O(n²) trong trường hợp xấu cho các tập láng giềng (mỗi máy nhiễm giữ tối đa O(n) gốc).

### Sau bài này bạn nên biết

- Khi việc **xóa đỉnh** làm thay đổi liên thông, hãy xây thành phần trên **phần đồ thị không bị ảnh hưởng** (ở đây là các máy sạch) rồi xét các đỉnh đặc biệt như "cổng" nối vào.
- Câu hỏi "ai là **nguồn duy nhất** của nhóm này?" là mẫu chung cho các bài chọn một phần tử để loại bỏ.
- So sánh với bài 924: cùng dữ liệu, khác một chữ ("gỡ khỏi danh sách" so với "xóa khỏi mạng"), lời giải đổi hẳn. Đọc đề kỹ phần thao tác.

### Bài nâng cao gợi ý

- [924. Minimize Malware Spread](#p0924): phiên bản máy vẫn ở lại mạng, chỉ cần thành phần liên thông thường.
- [1192. Critical Connections in a Network](#p1192): tìm cạnh mà xóa đi làm mất liên thông (cầu), bước tiếp theo khi nghĩ về "cửa ngõ".
- [547. Number of Provinces](#p0547): bài nền về thành phần liên thông trên ma trận kề.

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [3493. Properties Graph](#p3493) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p0934"></a>934. Shortest Bridge

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-bridge/) · [Lời giải 4 ngôn ngữ](../../medium/0934-shortest-bridge/)

### Bài toán hỏi gì

Một lưới vuông 0/1 có đúng hai hòn đảo (các ô đất 1 nối nhau theo bốn hướng). Hỏi phải lấp ít nhất bao nhiêu ô nước để hai đảo dính vào nhau.

### Cách nghĩ

- **Ngây thơ:** với mỗi ô của đảo A, chạy BFS tới đảo B rồi lấy nhỏ nhất. Mỗi BFS tốn O(n²), lặp lại cho O(n²) ô đất là O(n⁴).
- **Đổi câu hỏi:** ta không quan tâm cây cầu bắt đầu từ ô *nào* của đảo A. Ta muốn khoảng cách ngắn nhất từ **cả tập** đảo A tới đảo B. Thay vì chạy nhiều BFS, hãy đặt **mọi ô của đảo A làm nguồn cùng lúc**: BFS đa nguồn.
- BFS lan theo từng lớp: lớp 0 là chính đảo A, lớp 1 là các ô nước kề đảo A, lớp 2 là các ô kề lớp 1... Lần đầu tiên chạm vào một ô đất **chưa đánh dấu** (tức thuộc đảo B), số lớp nước đã đi qua chính là số ô phải lấp.
- Còn lại một việc: **xác định đảo A**. Tìm một ô đất bất kỳ rồi loang (DFS hoặc BFS) để đánh dấu toàn bộ đảo đó. Vậy bài này ghép hai công cụ quen thuộc: **loang để tách thành phần**, rồi **BFS đa nguồn để đo khoảng cách**.

### Kiến thức cần có trước

- Loang trên lưới để tìm một hòn đảo ([200. Number of Islands](#p0200)).
- BFS theo lớp cho đường đi ngắn nhất trên đồ thị không trọng số.
- BFS đa nguồn: đưa nhiều điểm xuất phát vào hàng đợi ngay từ đầu.

### Ý tưởng và sơ đồ

Hai pha của thuật toán:

```mermaid
flowchart TD
    A["Tìm ô đất đầu tiên"] --> B["Pha 1: DFS loang cả đảo A<br/>đánh dấu, đưa mọi ô vào hàng đợi"]
    B --> C["Pha 2: BFS từ cả đảo A, steps = 0"]
    C --> D{"Ô kề chưa đánh dấu<br/>là đất?"}
    D -- "Có, đó là đảo B" --> R(["Trả về steps"])
    D -- "Không, là nước" --> E["Đánh dấu, đưa vào lớp kế"]
    E --> F["Hết lớp: steps += 1"] --> C
```

Với lưới `[[0,1,0],[0,0,0],[0,0,1]]`, đảo A là ô `(0,1)`, đảo B là ô `(2,2)`:

```mermaid
flowchart LR
    L0["steps = 0: xử lý (0,1)<br/>gặp nước (0,0) (0,2) (1,1)"] --> L1["steps = 1: xử lý lớp đó<br/>gặp nước (1,0) (1,2) (2,1)"]
    L1 --> L2["steps = 2: xử lý lớp đó<br/>từ (1,2) chạm (2,2) là đất"]
    L2 --> HIT(["Trả về 2"])
```

### Các bước giải

1. Tìm một ô đất bất kỳ; dùng ngăn xếp để loang toàn bộ đảo chứa nó, đánh dấu `seen` và đưa mọi ô vào hàng đợi.
2. Đặt `steps = 0`. Xử lý hàng đợi theo từng lớp.
3. Với mỗi ô trong lớp, xét bốn ô kề trong lưới và chưa đánh dấu: nếu là đất thì trả về `steps`; nếu là nước thì đánh dấu và đưa vào lớp kế.
4. Hết một lớp thì tăng `steps`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô được thăm tối đa một lần trong mỗi pha.
- **Bộ nhớ:** O(n²) cho mảng đánh dấu và hàng đợi.

### Sau bài này bạn nên biết

- "Khoảng cách ngắn nhất từ **một tập** tới một tập khác" ⇒ BFS đa nguồn, đừng chạy BFS cho từng điểm.
- Đếm theo lớp: hoặc xử lý từng lớp với `for` theo kích thước hàng đợi, hoặc lưu khoảng cách trong từng ô.
- Dùng DFS **bằng ngăn xếp** thay đệ quy để tránh tràn ngăn xếp khi đảo lớn (n tới 100 nghĩa là tới 10⁴ ô).
- Ô đất chưa đánh dấu chắc chắn thuộc đảo B, vì toàn bộ đảo A đã được đánh dấu ở pha 1.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](#p0994): BFS đa nguồn theo lớp, đếm số phút.
- [542. 01 Matrix](#p0542): khoảng cách từ mỗi ô tới số 0 gần nhất, BFS đa nguồn từ mọi số 0.
- [1162. As Far from Land as Possible](#p1162): ngược lại, tìm ô nước xa đất nhất.
- [827. Making A Large Island](#p0827): gán nhãn từng đảo rồi thử lấp một ô để nối nhiều đảo.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0947"></a>947. Most Stones Removed with Same Row or Column

**Độ khó:** Trung bình · **Tag:** Hash Table, Depth-First Search, Union-Find, Graph Theory, Bipartite Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) · [Lời giải 4 ngôn ngữ](../../medium/0947-most-stones-removed-with-same-row-or-column/)

### Bài toán hỏi gì

Có các viên đá nằm ở những điểm nguyên khác nhau trên lưới. Một viên đá được phép bỏ đi nếu vẫn còn một viên khác cùng hàng hoặc cùng cột với nó. Hỏi bỏ được nhiều nhất bao nhiêu viên.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự bỏ đá bằng quay lui. Số thứ tự là giai thừa, không khả thi.
- **Đổi sang đồ thị:** nối hai viên đá nếu chúng cùng hàng hoặc cùng cột. Câu hỏi về "thứ tự bỏ" trở thành câu hỏi về **thành phần liên thông**.
- **Quan sát then chốt:** trong một thành phần liên thông có `k` viên, luôn bỏ được đúng `k - 1` viên: lấy một cây khung, lần lượt bỏ các lá (mỗi lá vẫn còn cha của nó cùng hàng/cột). Viên cuối cùng của thành phần thì không bao giờ bỏ được vì không còn ai cùng hàng/cột. Vậy đáp án là **số viên đá trừ số thành phần**.
- **Đếm thành phần cho nhanh:** so sánh mọi cặp đá tốn O(n²). Thay vào đó, coi mỗi **hàng** và mỗi **cột** là một đỉnh; mỗi viên đá `(r, c)` là một cạnh nối hàng `r` với cột `c`. Hai viên đá liên thông khi và chỉ khi các đường thẳng của chúng nằm cùng một tập trong Union-Find.
- Để hàng và cột không trùng khóa, cột `c` dùng khóa `~c` (một số âm).

### Kiến thức cần có trước

- Đồ thị, thành phần liên thông, cây khung.
- Union-Find (Disjoint Set Union) với nén đường đi.
- Kỹ thuật "đỉnh ảo": đưa hàng/cột hoặc thuộc tính chung thành đỉnh để tránh so sánh từng cặp.

### Ý tưởng và sơ đồ

Với các viên đá `(0,0), (0,1), (1,0), (1,2), (2,1), (2,2)`: mỗi viên đá nối một đỉnh hàng với một đỉnh cột.

```mermaid
flowchart LR
    R0["Hàng 0"] --- C0["Cột 0"]
    R0 --- C1["Cột 1"]
    R1["Hàng 1"] --- C0
    R1 --- C2["Cột 2"]
    R2["Hàng 2"] --- C1
    R2 --- C2
```

Tất cả sáu đỉnh hàng/cột liên thông thành một khối, nên chỉ có 1 thành phần: bỏ được `6 - 1 = 5` viên.

Cách duy trì số thành phần trong khi duyệt:

```mermaid
flowchart TD
    S["Viên đá (r, c)"] --> A{"Khóa r hoặc ~c mới?"}
    A -- "Có" --> ADD["Tạo tập mới<br/>components + 1"] --> U
    A -- "Không" --> U{"find(r) ≠ find(~c)?"}
    U -- "Có" --> M["Hợp hai tập<br/>components - 1"]
    U -- "Không" --> K["Đã cùng tập, bỏ qua"]
    M --> NX(["Viên tiếp theo"])
    K --> NX
```

### Các bước giải

1. Tạo Union-Find dạng bảng băm (khóa tạo khi gặp lần đầu), biến `components = 0`.
2. Với mỗi viên `(r, c)`: thêm khóa `r` và `~c` nếu chưa có (mỗi khóa mới tăng `components`).
3. Hợp `r` với `~c`; nếu hai gốc khác nhau thì giảm `components`.
4. Trả về `số viên đá - components`.

### Độ phức tạp

- **Thời gian:** O(n · α(n)), gần như tuyến tính.
- **Bộ nhớ:** O(n) cho bảng cha.

### Sau bài này bạn nên biết

- Bài "bỏ được bao nhiêu" thường quy về **số phần tử trừ số thành phần**: mỗi thành phần phải giữ lại một đại diện.
- Đưa **thuộc tính chung** (hàng, cột, ước số, email...) thành đỉnh giúp giảm từ O(n²) cặp xuống O(n) cạnh.
- Khi gộp hai loại khóa vào một bảng, phải tách miền giá trị (ở đây dùng `~c`, hoặc cộng thêm một hằng số lớn hơn mọi chỉ số hàng).

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông kinh điển bằng Union-Find hoặc DFS.
- [721. Accounts Merge](#p0721): dùng email làm "đỉnh chung" để gộp các tài khoản, cùng kỹ thuật đỉnh ảo.
- [952. Largest Component Size by Common Factor](#p0952): ước nguyên tố đóng vai trò đỉnh trung gian giống hàng/cột ở bài này.
- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh tạo chu trình.

### Bài liên quan (cùng tag)

- [785. Is Graph Bipartite?](#p0785) (Bipartite Graph, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](#p0886) (Bipartite Graph, Depth-First Search, Graph Theory, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [2368. Reachable Nodes With Restrictions](#p2368) (Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [3493. Properties Graph](#p3493) (Depth-First Search, Graph Theory, Hash Table, Union-Find)

---

## <a id="p0952"></a>952. Largest Component Size by Common Factor

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Union-Find, Number Theory, Prime Factorization · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-component-size-by-common-factor/) · [Lời giải 4 ngôn ngữ](../../hard/0952-largest-component-size-by-common-factor/)

### Bài toán hỏi gì

Coi mỗi số trong mảng (các số khác nhau) là một đỉnh; hai số được nối nếu chúng có ước chung lớn hơn 1. Tìm số đỉnh của thành phần liên thông lớn nhất.

### Cách nghĩ

- **Ngây thơ:** với mọi cặp số, tính `gcd` để quyết định có cạnh hay không, rồi đếm thành phần. Với 2·10^4 số, số cặp là 2·10^8, quá chậm.
- **Đổi câu hỏi:** "hai số có ước chung > 1" tương đương "hai số có **chung một ước nguyên tố**". Vậy thay vì nối số với số, hãy nối **số với các ước nguyên tố của nó**.
- Ước nguyên tố trở thành **đỉnh trung gian** (hub): hai số chung ước nguyên tố `p` sẽ cùng nối tới `p`, nên tự động cùng thành phần. Số cạnh giảm từ O(n²) xuống O(n · số ước nguyên tố), mà mỗi số ≤ 10^5 có không quá 6 ước nguyên tố phân biệt.
- **Cài đặt gọn:** dùng Union-Find trên miền giá trị `0..max`. Số `x` và số nguyên tố `p` đều chỉ là chỉ số trong cùng một mảng cha.
- **Phân tích thừa số:** chia thử với `p` từ 2 tới `√n`; phần còn lại lớn hơn 1 chắc chắn là một số nguyên tố (lớn hơn `√x`).
- Khi đếm, **chỉ đếm các số có trong mảng**; các đỉnh nguyên tố chỉ là cầu nối, không tính vào kích thước.

### Kiến thức cần có trước

- Union-Find với nén đường đi ([947. Most Stones Removed with Same Row or Column](#p0947) dùng cùng kỹ thuật đỉnh trung gian).
- Phân tích thừa số nguyên tố bằng chia thử, hoặc sàng ước nguyên tố nhỏ nhất.
- Tính chất: `gcd(a, b) > 1` khi và chỉ khi `a` và `b` có chung một ước nguyên tố.

### Ý tưởng và sơ đồ

Với `nums = [4, 6, 15, 35]`: ước nguyên tố của 4 là {2}, của 6 là {2, 3}, của 15 là {3, 5}, của 35 là {5, 7}.

```mermaid
flowchart LR
    N4["4"] --- P2(("2"))
    N6["6"] --- P2
    N6 --- P3(("3"))
    N15["15"] --- P3
    N15 --- P5(("5"))
    N35["35"] --- P5
    N35 --- P7(("7"))
```

Bốn số nối với nhau qua chuỗi 2 → 3 → 5, nên thành phần lớn nhất có 4 số (các đỉnh 2, 3, 5, 7 không được đếm).

Xử lý một số `x`:

```mermaid
flowchart TD
    S["n = x, p = 2"] --> Q{"p × p ≤ n?"}
    Q -- "Có" --> D{"p chia hết n?"}
    D -- "Có" --> U["union(x, p)<br/>chia n cho p tới khi hết"] --> I["p = p + 1"]
    D -- "Không" --> I
    I --> Q
    Q -- "Không" --> R{"n > 1?"}
    R -- "Có" --> U2["union(x, n): n là số nguyên tố lớn"]
    R -- "Không" --> E(["Xong số x"])
    U2 --> E
```

### Các bước giải

1. Tạo Union-Find trên `0..max(nums)`.
2. Với mỗi `x`, phân tích thừa số bằng chia thử và hợp `x` với từng ước nguyên tố.
3. Duyệt lại `nums`, đếm số lượng theo gốc `find(x)`, lấy giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n · √M · α(M)) với `M` là giá trị lớn nhất; có thể giảm phần phân tích thừa số xuống O(log M) mỗi số bằng sàng ước nguyên tố nhỏ nhất.
- **Bộ nhớ:** O(M) cho mảng cha.

### Sau bài này bạn nên biết

- Mẫu **đỉnh trung gian**: thay quan hệ "từng cặp" bằng quan hệ qua một thuộc tính chung để tránh O(n²).
- Quy `gcd > 1` về "chung ước nguyên tố" là bước chuyển then chốt trong nhiều bài số học + đồ thị.
- Khi trộn hai loại đỉnh trong Union-Find, nhớ chỉ đếm loại đỉnh mà đề bài hỏi.
- Số 1 không có ước nguyên tố, nên luôn là một thành phần riêng.

### Bài nâng cao gợi ý

- [947. Most Stones Removed with Same Row or Column](#p0947): cùng ý tưởng hàng/cột làm đỉnh trung gian.
- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes, công cụ để tăng tốc phân tích thừa số.
- [1998. GCD Sort of an Array](05-toan-va-bit.md#p1998): dùng đúng Union-Find qua ước nguyên tố để quyết định có sắp xếp được không.
- [2709. Greatest Common Divisor Traversal](05-toan-va-bit.md#p2709): hỏi toàn bộ mảng có liên thông theo quan hệ gcd không.

### Bài liên quan (cùng tag)

- [1998. GCD Sort of an Array](05-toan-va-bit.md#p1998) (Array, Math, Number Theory, Prime Factorization, Union-Find)
- [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521) (Array, Hash Table, Math, Number Theory, Prime Factorization)
- [2584. Split the Array to Make Coprime Products](05-toan-va-bit.md#p2584) (Array, Hash Table, Math, Number Theory, Prime Factorization)
- [2709. Greatest Common Divisor Traversal](05-toan-va-bit.md#p2709) (Array, Math, Number Theory, Prime Factorization, Union-Find)
- [3378. Count Connected Components in LCM Graph](05-toan-va-bit.md#p3378) (Array, Hash Table, Math, Number Theory, Union-Find)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Hash Table, Math, Number Theory)

---

## <a id="p0959"></a>959. Regions Cut By Slashes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Planar Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/regions-cut-by-slashes/) · [Lời giải 4 ngôn ngữ](../../medium/0959-regions-cut-by-slashes/)

### Bài toán hỏi gì

Một lưới vuông `n x n`, mỗi ô chứa `/`, `\` hoặc khoảng trắng; mỗi dấu gạch là một bức tường chạy theo đường chéo của ô. Hãy đếm xem các bức tường chia hình vuông lớn thành bao nhiêu vùng liền nhau.

### Cách nghĩ

- **Khó khăn:** các vùng ở đây không phải ô nguyên vẹn. Một dấu gạch cắt ô làm hai tam giác, nên không thể đếm "đảo" trên lưới ô như bài [200. Number of Islands](#p0200).
- **Cách 1, phóng to lưới:** vẽ mỗi ô thành lưới `3 x 3` điểm ảnh, tô đường chéo là tường, rồi đếm vùng bằng DFS. Dễ nghĩ nhưng tốn gấp 9 lần bộ nhớ và cần lý do vì sao `3 x 3` là đủ.
- **Câu hỏi then chốt:** đơn vị nhỏ nhất nào **không bao giờ bị tường cắt**? Cắt mỗi ô theo **cả hai** đường chéo được 4 tam giác: trên, phải, dưới, trái. Mỗi bức tường trong ô chỉ nằm dọc theo cạnh của các tam giác này, nên bài toán trở thành: tam giác nào nối với tam giác nào?
  - Ô trống: cả 4 tam giác thông nhau.
  - `/`: trên nối trái, phải nối dưới.
  - `\`: trên nối phải, dưới nối trái.
  - Giữa hai ô kề nhau không bao giờ có tường: tam giác phải nối tam giác trái của ô bên phải; tam giác dưới nối tam giác trên của ô bên dưới.
- Đếm số thành phần liên thông trên đồ thị đó là việc của **Union-Find**: mỗi lần hợp nhất thành công thì số vùng giảm 1.

### Kiến thức cần có trước

- Union-Find (hợp nhất và tìm gốc) với nén đường đi.
- Đếm thành phần liên thông trên lưới ([200. Number of Islands](#p0200)).
- Đánh chỉ số phẳng cho ô `(r, c)`: `r * n + c`.

### Ý tưởng và sơ đồ

Bốn tam giác của một ô và cách mỗi ký tự nối chúng:

```mermaid
flowchart LR
    subgraph O1["Ô trống"]
        T1["trên"] --- R1["phải"] --- B1["dưới"] --- L1["trái"]
    end
    subgraph O2["Ô '/'"]
        T2["trên"] --- L2["trái"]
        R2["phải"] --- B2["dưới"]
    end
    subgraph O3["Ô gạch ngược"]
        T3["trên"] --- R3["phải"]
        B3["dưới"] --- L3["trái"]
    end
```

Nối giữa các ô kề nhau (luôn thông, vì tường chỉ nằm trong ô):

```mermaid
flowchart LR
    A["Ô (r, c)<br/>tam giác phải"] --- B["Ô (r, c+1)<br/>tam giác trái"]
    C["Ô (r, c)<br/>tam giác dưới"] --- D["Ô (r+1, c)<br/>tam giác trên"]
```

Ví dụ lưới `["/\\", "\\/"]` (một hình thoi ở giữa): 4 góc bị cắt riêng và phần hình thoi ở giữa, tổng cộng 5 vùng.

### Các bước giải

1. Tạo Union-Find cho `4n²` tam giác, đặt `regions = 4n²`.
2. Với mỗi ô, hợp nhất các tam giác bên trong theo ký tự của ô.
3. Hợp nhất tam giác phải với tam giác trái của ô bên phải, tam giác dưới với tam giác trên của ô bên dưới.
4. Mỗi lần hợp nhất hai tập khác nhau, giảm `regions`; trả về `regions`.

### Độ phức tạp

- **Thời gian:** O(n² · α(n²)), mỗi ô tốn một số lần hợp nhất cố định.
- **Bộ nhớ:** O(n²) cho mảng cha.

### Sau bài này bạn nên biết

- Khi đối tượng bị "cắt" bởi hình học, hãy **chia nhỏ** đến mức đơn vị không còn bị cắt, rồi quay về bài đếm thành phần liên thông.
- Union-Find đếm số vùng rất gọn: bắt đầu từ số phần tử, mỗi lần hợp nhất thành công trừ 1.
- Cẩn thận với ký tự `\` trong mã nguồn và JSON: phải viết `"\\"`.
- Cách phóng to `3 x 3` cũng đúng; hiểu vì sao `2 x 2` lại sai (hai đường chéo liền nhau chặn mất lối đi) là bài tập tốt.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): dạng cơ bản của đếm vùng trên lưới.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông bằng Union-Find trên đồ thị tổng quát.
- [684. Redundant Connection](#p0684): dùng Union-Find để phát hiện cạnh tạo chu trình.
- [130. Surrounded Regions](#p0130): vùng trên lưới, quyết định theo việc có chạm biên hay không.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p0990"></a>990. Satisfiability of Equality Equations

**Độ khó:** Trung bình · **Tag:** Array, String, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/satisfiability-of-equality-equations/) · [Lời giải 4 ngôn ngữ](../../medium/0990-satisfiability-of-equality-equations/)

### Bài toán hỏi gì

Cho danh sách các phương trình trên các biến một chữ cái, mỗi phương trình nói hai biến bằng nhau (`a==b`) hoặc khác nhau (`a!=b`). Hỏi có thể gán số nguyên cho các biến sao cho mọi phương trình đều đúng không.

### Cách nghĩ

- **Ngây thơ:** thử gán giá trị cho 26 biến, quá nhiều khả năng.
- **Quan sát 1:** phép bằng có tính bắc cầu. Các phương trình `==` chia 26 chữ cái thành các **nhóm** mà mọi biến trong nhóm buộc phải cùng giá trị. Đây là bài toán **thành phần liên thông**.
- **Quan sát 2:** phương trình `!=` không ép buộc gì thêm ngoài việc hai biến của nó phải nằm ở hai nhóm khác nhau. Nếu điều đó đúng với mọi `!=`, chỉ cần cho mỗi nhóm một giá trị riêng là xong. Vậy hệ có nghiệm **khi và chỉ khi** không có `!=` nào nối hai biến cùng nhóm.
- **Bẫy thứ tự:** nếu xử lý lần lượt từng phương trình, một `!=` có thể xuất hiện trước chuỗi `==` chứng minh mâu thuẫn. Vì vậy phải làm **hai lượt**: gộp hết các `==` trước, kiểm tra các `!=` sau.
- Union-Find là công cụ tự nhiên: gộp nhóm và hỏi "cùng nhóm không" đều gần như O(1).

### Kiến thức cần có trước

- Cấu trúc Union-Find (Disjoint Set Union) với nén đường đi.
- Khái niệm thành phần liên thông trong đồ thị vô hướng.

### Ý tưởng và sơ đồ

Ví dụ `["a!=c", "a==b", "b==c"]`: nếu kiểm tra `a!=c` ngay từ đầu thì thấy hợp lệ, nhưng sau khi gộp hết `==` thì `a`, `b`, `c` cùng nhóm.

```mermaid
flowchart LR
    subgraph L1["Lượt 1: gộp các =="]
        A["a"] --- B["b"]
        B --- C["c"]
    end
    subgraph L2["Lượt 2: kiểm tra !="]
        Q{"find(a) == find(c)?"}
    end
    L1 --> Q
    Q -- "Có" --> F(["Mâu thuẫn: false"])
```

Luồng tổng quát:

```mermaid
flowchart TD
    S["parent[x] = x cho 26 chữ"] --> P1["Với mỗi x==y: union(x, y)"]
    P1 --> P2["Với mỗi x!=y"]
    P2 --> Q{"find(x) == find(y)?"}
    Q -- "Có" --> F(["Trả false"])
    Q -- "Không" --> N{"Còn phương trình != ?"}
    N -- "Có" --> P2
    N -- "Không" --> T(["Trả true"])
```

### Các bước giải

1. Khởi tạo `parent[i] = i` cho 26 chữ cái.
2. Lượt 1: với mỗi phương trình có ký tự thứ hai là `=`, hợp nhất nhóm của hai chữ.
3. Lượt 2: với mỗi phương trình có ký tự thứ hai là `!`, nếu hai chữ có cùng gốc thì trả `false`.
4. Trả `true`.

### Độ phức tạp

- **Thời gian:** O(n·α(26)), thực tế là O(n) với n phương trình.
- **Bộ nhớ:** O(1): mảng 26 phần tử.

### Sau bài này bạn nên biết

- Quan hệ **tương đương** (phản xạ, đối xứng, bắc cầu) là tín hiệu dùng Union-Find.
- Ràng buộc "khác nhau" chỉ cần kiểm tra **sau khi** mọi ràng buộc "bằng nhau" đã được áp dụng.
- `a!=a` luôn sai: Union-Find xử lý tự nhiên vì một chữ luôn cùng gốc với chính nó.
- Khi tập phần tử nhỏ và cố định (26 chữ), có thể dùng mảng thay cho bảng băm.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông, bài nhập môn Union-Find.
- [684. Redundant Connection](#p0684): dùng Union-Find để phát hiện cạnh tạo chu trình.
- [399. Evaluate Division](#p0399): phiên bản có "trọng số": thay vì bằng nhau, các biến có tỉ lệ với nhau.
- [721. Accounts Merge](#p0721): gộp nhóm theo quan hệ chung email, cần ánh xạ chuỗi sang chỉ số.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Array, Graph Theory, String, Union-Find)
- [332. Reconstruct Itinerary](#p0332) (Array, Graph Theory, String)
- [721. Accounts Merge](#p0721) (Array, String, Union-Find)
- [839. Similar String Groups](#p0839) (Array, String, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Graph Theory, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Graph Theory, Union-Find)

---

## <a id="p0994"></a>994. Rotting Oranges

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/rotting-oranges/) · [Lời giải 4 ngôn ngữ](../../medium/0994-rotting-oranges/)

### Bài toán hỏi gì

Một lưới gồm ô trống, cam tươi và cam thối. Mỗi phút, mọi quả cam tươi kề cạnh (trên, dưới, trái, phải) với một quả cam thối sẽ bị thối theo. Hỏi sau bao nhiêu phút thì không còn cam tươi, hoặc trả `-1` nếu có quả không bao giờ thối.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng phút bằng cách quét cả lưới, tìm cam tươi cạnh cam thối, lặp tới khi không đổi. Mỗi phút O(R·C), số phút có thể tới O(R·C), tổng O((R·C)²).
- **Quan sát:** sự lây lan đi đúng **một ô mỗi phút** từ **mọi** quả thối cùng lúc. Vậy phút mà một quả cam bị thối chính là **khoảng cách ngắn nhất** từ nó tới quả thối ban đầu gần nhất.
- "Khoảng cách ngắn nhất trên lưới không trọng số" là BFS. Có nhiều điểm xuất phát thì đưa **tất cả vào hàng đợi từ đầu** với khoảng cách 0: đó là **BFS đa nguồn**. Nó tương đương việc thêm một nút nguồn ảo nối tới mọi quả thối.
- Xử lý hàng đợi theo từng tầng thì mỗi tầng là một phút.
- Đếm số cam tươi từ đầu; nếu BFS kết thúc mà còn cam tươi thì chúng nằm ở vùng không thể tới, trả `-1`.

### Kiến thức cần có trước

- BFS trên lưới với 4 hướng.
- Duyệt theo tầng để đếm số bước ([102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102)).

### Ý tưởng và sơ đồ

Lưới `[[2,1,1],[1,1,0],[0,1,1]]`: các tầng BFS (số là phút bị thối):

```mermaid
flowchart LR
    M0["Phút 0<br/>(0,0)"] --> M1["Phút 1<br/>(0,1) (1,0)"]
    M1 --> M2["Phút 2<br/>(0,2) (1,1)"]
    M2 --> M3["Phút 3<br/>(2,1)"]
    M3 --> M4["Phút 4<br/>(2,2)"]
    M4 --> R(["Hết cam tươi: 4"])
```

Vì sao BFS đa nguồn đúng: nó giống BFS đơn nguồn từ một nút ảo.

```mermaid
flowchart TD
    V["Nguồn ảo (phút -1)"] --> R1["Cam thối A"]
    V --> R2["Cam thối B"]
    R1 --> F1["Cam tươi gần A: phút 1"]
    R2 --> F2["Cam tươi gần B: phút 1"]
    F1 --> F3["Phút 2 ..."]
    F2 --> F3
```

### Các bước giải

1. Quét lưới: đưa mọi ô thối vào tầng đầu, đếm số cam tươi `fresh`.
2. Khi tầng hiện tại khác rỗng và `fresh > 0`: với mỗi ô trong tầng, xét 4 ô kề; ô nào là cam tươi thì đánh dấu thối, giảm `fresh`, đưa vào tầng sau. Hết tầng thì tăng `phút`.
3. Trả `phút` nếu `fresh == 0`, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(R·C): mỗi ô vào hàng đợi tối đa một lần.
- **Bộ nhớ:** O(R·C) cho bản sao lưới và hàng đợi.

### Sau bài này bạn nên biết

- **BFS đa nguồn**: khi câu hỏi là "khoảng cách tới nguồn gần nhất", khởi tạo hàng đợi với tất cả các nguồn.
- Đánh dấu ô **ngay khi đưa vào hàng đợi** để không thêm trùng.
- Điều kiện dừng `fresh > 0` tránh đếm dư một phút sau khi đã hết cam tươi; và lưới không có cam tươi nào thì đáp án là 0, không phải -1.
- Nên làm trên bản sao nếu không muốn sửa dữ liệu đầu vào.

### Bài nâng cao gợi ý

- [542. 01 Matrix](#p0542): khoảng cách từ mỗi ô tới số 0 gần nhất, BFS đa nguồn kinh điển.
- [1162. As Far from Land as Possible](#p1162): BFS đa nguồn từ mọi ô đất, tìm ô nước xa nhất.
- [286. Walls and Gates](https://leetcode.com/problems/walls-and-gates/): cùng mẫu, nguồn là các cửa.
- [934. Shortest Bridge](#p0934): BFS đa nguồn từ cả một hòn đảo.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1020"></a>1020. Number of Enclaves

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-enclaves/) · [Lời giải 4 ngôn ngữ](../../medium/1020-number-of-enclaves/)

### Bài toán hỏi gì

Cho lưới 0/1, ô 1 là đất. Đếm số ô đất mà từ đó **không thể** đi ra mép lưới, nếu chỉ được bước sang ô đất kề cạnh (trên, dưới, trái, phải).

### Cách nghĩ

- **Ngây thơ:** với từng ô đất, chạy một lần tìm kiếm xem có chạm mép không. Mỗi lần có thể duyệt cả lưới, nên tổng là O((m·n)²).
- **Đảo ngược câu hỏi:** thay vì hỏi "ô này có thoát được không?", hỏi "từ mép, ta **đi vào** được những ô nào?". Đường đi trên lưới là hai chiều: ô `X` thoát ra mép được khi và chỉ khi có một ô đất ở mép đi tới `X` được.
- Vậy chỉ cần **một lần loang (flood fill)** xuất phát đồng thời từ mọi ô đất ở mép. Mọi ô được loang tới là ô thoát được; ô đất còn lại chính là đáp án.
- Đây là mẫu **tìm kiếm đa nguồn** (multi-source): gom nhiều điểm xuất phát vào cùng một ngăn xếp/hàng đợi, mỗi ô chỉ thăm một lần.
- Nhìn theo góc khác: mỗi vùng đất là một thành phần liên thông; vùng nào chạm mép thì bị loại, vùng nào không chạm mép thì cộng hết kích thước. Union-Find cũng làm được, nhưng loang từ mép gọn hơn.

### Kiến thức cần có trước

- Duyệt lưới như đồ thị: bốn hướng, kiểm tra biên ([200. Number of Islands](#p0200)).
- DFS bằng ngăn xếp tường minh (tránh tràn ngăn xếp đệ quy khi lưới lớn).
- Ý tưởng "loang từ mép" của [130. Surrounded Regions](#p0130).

### Ý tưởng và sơ đồ

Lưới ví dụ (`#` là đất, `.` là nước):

```
. . . .
# . # .
. # # .
. . . .
```

Ô `#` ở hàng 1 cột 0 nằm trên mép nên bị loang tới; ba ô `#` còn lại không nối với mép, nên đáp án là 3.

```mermaid
flowchart LR
    B["Ô đất ở mép<br/>(1,0)"] --> M["Đánh dấu: thoát được"]
    I1["(1,2)"] --- I2["(2,2)"]
    I2 --- I3["(2,1)"]
    I3 -. "không nối với mép" .-> K(["Đếm: 3 ô bị kẹt"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    S["Đẩy mọi ô đất ở mép vào ngăn xếp, đánh dấu"] --> Q{"Ngăn xếp rỗng?"}
    Q -- "Không" --> P["Lấy một ô ra"] --> N["Với 4 ô kề: là đất, chưa đánh dấu?<br/>Đánh dấu và đẩy vào"] --> Q
    Q -- "Có" --> C(["Đếm ô đất chưa đánh dấu"])
```

### Các bước giải

1. Duyệt hàng đầu, hàng cuối, cột đầu, cột cuối; ô nào là đất thì đánh dấu và đẩy vào ngăn xếp.
2. Lặp: lấy một ô, xét bốn ô kề; ô kề trong lưới, là đất và chưa đánh dấu thì đánh dấu và đẩy vào.
3. Khi ngăn xếp rỗng, đếm các ô đất chưa được đánh dấu.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được đánh dấu tối đa một lần.
- **Bộ nhớ:** O(m·n) cho mảng đánh dấu và ngăn xếp.

### Sau bài này bạn nên biết

- Khi câu hỏi là "từ mỗi ô có tới được tập đích không?", hãy **đi ngược từ tập đích** một lần thay vì tìm kiếm riêng từ từng ô.
- Tìm kiếm đa nguồn: đẩy mọi nguồn vào trước rồi chạy một vòng duy nhất.
- Đánh dấu ô **ngay khi đẩy vào**, không phải khi lấy ra, để một ô không bị đẩy nhiều lần.
- Trên lưới lớn, DFS đệ quy dễ tràn ngăn xếp (nhất là Python); ngăn xếp tường minh an toàn hơn.

### Bài nâng cao gợi ý

- [130. Surrounded Regions](#p0130): cùng mẫu loang từ mép, nhưng phải sửa lưới tại chỗ.
- [1254. Number of Closed Islands](#p1254): đếm số **đảo** bị kẹt thay vì số ô, vai trò đất và nước đổi chỗ.
- [417. Pacific Atlantic Water Flow](#p0417): loang ngược từ hai mép khác nhau rồi lấy giao.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1034"></a>1034. Coloring A Border

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/coloring-a-border/) · [Lời giải 4 ngôn ngữ](../../medium/1034-coloring-a-border/)

### Bài toán hỏi gì

Trên một lưới màu, xét **vùng liên thông** (theo 4 hướng) các ô cùng màu chứa một ô cho trước. Chỉ tô lại các ô nằm trên **viền** của vùng đó, tức các ô ở mép lưới hoặc kề một ô khác màu, rồi trả về lưới.

### Cách nghĩ

- Đây là biến thể của **loang (flood fill)** [733. Flood Fill](12-ma-tran-khoang-mo-phong.md#p0733): trước hết phải tìm toàn bộ vùng liên thông bằng DFS hoặc BFS.
- **Câu hỏi then chốt:** làm sao biết một ô nằm trên viền? Nhìn bốn ô kề: nếu có ô kề **ra ngoài lưới** hoặc **khác màu gốc**, ô đó là viền. Ô nằm sâu bên trong có cả bốn hàng xóm cùng vùng.
- **Cạm bẫy lớn nhất:** tô màu ngay trong lúc loang. Khi một ô đã đổi sang màu mới, các hàng xóm của nó sẽ thấy "một ô khác màu" và bị coi nhầm là viền, dù thực ra nằm bên trong. Ngoài ra, nếu màu mới trùng màu gốc, đánh dấu "đã thăm" bằng màu sẽ hỏng.
- **Cách sửa:** tách hai pha. Pha 1 loang và **ghi lại** các ô viền (dùng mảng `seen` riêng, không đụng vào lưới). Pha 2 mới tô màu cho các ô đã ghi. Nguyên tắc chung: **đừng sửa dữ liệu mà bạn vẫn còn đang đọc**.
- Dùng ngăn xếp tường minh thay cho đệ quy để tránh tràn ngăn xếp gọi hàm khi vùng lớn.

### Kiến thức cần có trước

- Duyệt lưới bằng DFS/BFS với 4 hướng ([200. Number of Islands](#p0200)).
- Kiểm tra biên của lưới.
- Mảng đánh dấu đã thăm.

### Ý tưởng và sơ đồ

Lưới 3×3 toàn số 1, bắt đầu từ ô giữa, màu mới 2. Ô giữa có đủ bốn hàng xóm cùng vùng nên **không** phải viền; tám ô quanh đều chạm mép lưới:

```mermaid
flowchart LR
    subgraph TRUOC["Trước"]
        T1["1 1 1<br/>1 1 1<br/>1 1 1"]
    end
    subgraph SAU["Sau"]
        S1["2 2 2<br/>2 1 2<br/>2 2 2"]
    end
    TRUOC -- "chỉ tô viền" --> SAU
```

Xử lý một ô lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    E{"Ngăn xếp rỗng?"} -- "Không" --> P["Lấy ô (r, c)"]
    E -- "Có" --> DONE(["Tô màu mọi ô viền đã ghi"])
    P --> N["Xét từng ô kề"]
    N --> Q{"Ô kề ngoài lưới<br/>hoặc khác màu gốc?"}
    Q -- "Có" --> B["Ghi (r, c) là viền"]
    Q -- "Không, chưa thăm" --> PUSH["Đánh dấu thăm, push ô kề"]
    B --> E
    PUSH --> E
```

### Các bước giải

1. Lưu màu gốc `original = grid[row][col]`.
2. Tạo mảng `seen`, đẩy ô xuất phát vào ngăn xếp.
3. Lặp khi ngăn xếp còn phần tử: lấy ô ra, xét 4 hàng xóm.
   - Ngoài lưới hoặc khác `original`: ô hiện tại là viền.
   - Cùng màu và chưa thăm: đánh dấu, đẩy vào.
4. Nếu là viền, thêm ô vào danh sách `border`.
5. Sau khi loang xong, tô `color` cho mọi ô trong `border`. Trả về lưới.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được thăm tối đa một lần, mỗi lần xét 4 hàng xóm.
- **Bộ nhớ:** O(m·n) cho `seen`, ngăn xếp và danh sách viền.

### Sau bài này bạn nên biết

- **Đọc xong rồi mới ghi**: khi quyết định của ô này phụ thuộc trạng thái gốc của ô khác, đừng thay đổi trạng thái trong lúc duyệt (cùng ý với bài Game of Life [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289)).
- Định nghĩa "viền" qua hàng xóm: mép lưới cũng tính là "khác".
- Dùng mảng `seen` riêng thay vì đánh dấu bằng màu, để an toàn khi màu mới trùng màu cũ.

### Bài nâng cao gợi ý

- [463. Island Perimeter](#p0463): đếm cạnh viền của một hòn đảo, cùng ý "hàng xóm khác loại".
- [130. Surrounded Regions](#p0130): tìm vùng không chạm mép lưới, loang từ biên vào.
- [695. Max Area of Island](#p0695): loang để đo diện tích từng vùng.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p1036"></a>1036. Escape a Large Maze

**Độ khó:** Khó · **Tag:** Array, Hash Table, Depth-First Search, Breadth-First Search, Bidirectional Search · [Đề bài trên LeetCode](https://leetcode.com/problems/escape-a-large-maze/) · [Lời giải 4 ngôn ngữ](../../hard/1036-escape-a-large-maze/)

### Bài toán hỏi gì

Trên lưới khổng lồ một triệu × một triệu ô, có tối đa vài trăm ô bị chặn. Hỏi có thể đi (lên, xuống, trái, phải) từ ô nguồn tới ô đích mà không bước vào ô bị chặn và không ra khỏi lưới hay không.

### Cách nghĩ

- **Ngây thơ:** BFS trên cả lưới. Lưới có 10^12 ô, không thể duyệt hết, cả về thời gian lẫn bộ nhớ.
- **Đổi câu hỏi:** đường đi chỉ thất bại khi nguồn hoặc đích bị **nhốt** trong một vùng kín. Vậy câu hỏi thực sự là: *vài trăm ô chặn có thể nhốt được một vùng lớn tới đâu?*
- **Quan sát then chốt:** với `b` ô chặn, vùng kín lớn nhất là một **tam giác ở góc lưới**, được khép bởi một đường chéo `b` ô (tận dụng hai cạnh lưới làm tường). Vùng đó chứa khoảng `b·(b−1)/2` ô. Với `b = 200`, chỉ cỡ 20 nghìn ô.
- Vậy BFS từ nguồn nhưng **dừng sớm**:
  - gặp đích: chắc chắn đi được;
  - đã thăm **nhiều hơn** `b·(b−1)/2` ô: nguồn không thể bị nhốt, đã "thoát";
  - hàng đợi cạn trước đó: nguồn bị nhốt và đích không ở cùng vùng, trả `false`.
- **Cạm bẫy:** nguồn thoát được chưa đủ, vì **đích** có thể là ô bị nhốt. Phải chạy cùng phép BFS giới hạn từ đích. Chỉ khi cả hai đều thoát (hoặc một phía tìm thấy phía kia) mới trả `true`.
- Ý tưởng tổng quát: khi không gian vô cùng lớn nhưng **chướng ngại ít**, hãy chặn trên lượng công việc bằng sức chứa của chướng ngại, chứ không phải bằng kích thước không gian.

### Kiến thức cần có trước

- BFS trên lưới với tập đã thăm.
- Mã hoá ô `(r, c)` thành một số nguyên (`r · 10^6 + c`) để dùng làm khoá bảng băm.
- Lập luận hình học đơn giản về diện tích vùng kín.

### Ý tưởng và sơ đồ

Ba ô chặn trên đường chéo nhốt được tam giác góc gồm 3 ô (đúng `3·2/2`):

```mermaid
flowchart TD
    subgraph GOC["Góc lưới (0,0)"]
        R0["hàng 0: S . X"]
        R1["hàng 1: . X ."]
        R2["hàng 2: X . ."]
    end
    GOC --> K(["S chỉ đi được 3 ô:<br/>(0,0), (0,1), (1,0)<br/>không vượt giới hạn 3, bị nhốt"])
```

Quyết định tổng thể:

```mermaid
flowchart TD
    A["BFS giới hạn từ nguồn"] --> QA{"Kết quả?"}
    QA -- "Gặp đích" --> T(["true"])
    QA -- "Hàng đợi cạn" --> F(["false: nguồn bị nhốt"])
    QA -- "Vượt b·(b−1)/2 ô" --> B["BFS giới hạn từ đích"]
    B --> QB{"Kết quả?"}
    QB -- "Gặp nguồn hoặc vượt giới hạn" --> T2(["true"])
    QB -- "Hàng đợi cạn" --> F2(["false: đích bị nhốt"])
```

### Các bước giải

1. Đưa các ô chặn vào tập băm với khoá `r · 10^6 + c`.
2. Tính `limit = b·(b−1)/2` với `b` là số ô chặn.
3. Hàm `escapes(start, goal)`: BFS từ `start`, bỏ qua ô ngoài lưới, ô chặn, ô đã thăm.
   - Gặp `goal`: trả `true`.
   - Kích thước tập đã thăm vượt `limit`: trả `true`.
   - Hàng đợi cạn: trả `false`.
4. Trả về `escapes(source, target) && escapes(target, source)`.

### Độ phức tạp

- **Thời gian:** O(b²) mỗi lần BFS, vì dừng sau khoảng `b²/2` ô.
- **Bộ nhớ:** O(b²) cho tập đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- Không gian lớn không có nghĩa phải duyệt hết: tìm **chặn trên** cho phần "thú vị" của bài (ở đây là diện tích vùng kín).
- Kiểm tra **cả hai đầu** khi câu hỏi là "có đường nối không": bất kỳ đầu nào cũng có thể bị cô lập.
- Mã hoá toạ độ thành số: nhớ dùng kiểu 64 bit (C# `long`); 10^6 · 10^6 vượt `int` 32 bit. Trong JavaScript, 10^12 vẫn nằm trong vùng số nguyên chính xác của `Number`.
- Với `b ≤ 1`, giới hạn bằng 0: một ô chặn không thể nhốt ai, BFS thoát ngay.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): BFS trên không gian trạng thái ngầm định, có thể tăng tốc bằng BFS hai chiều.
- [752. Open the Lock](#p0752): BFS trên đồ thị ngầm với các trạng thái bị cấm.
- [1091. Shortest Path in Binary Matrix](#p1091): BFS trên lưới có vật cản, tìm đường ngắn nhất.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [752. Open the Lock](#p0752) (Array, Bidirectional Search, Breadth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Hash Table)

---

## <a id="p1042"></a>1042. Flower Planting With No Adjacent

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Graph Coloring · [Đề bài trên LeetCode](https://leetcode.com/problems/flower-planting-with-no-adjacent/) · [Lời giải 4 ngôn ngữ](../../medium/1042-flower-planting-with-no-adjacent/)

### Bài toán hỏi gì

Có `n` khu vườn nối với nhau bằng các lối đi hai chiều, mỗi vườn chạm tối đa ba lối đi. Hãy chọn cho mỗi vườn một trong bốn loại hoa sao cho hai vườn có lối đi nối nhau luôn trồng hai loại khác nhau. Trả về một cách chọn bất kỳ.

### Cách nghĩ

- **Nhận ra dạng bài:** vườn là đỉnh, lối đi là cạnh, loại hoa là màu: đây là bài **tô màu đồ thị** với 4 màu.
- **Nỗi sợ ban đầu:** tô màu đồ thị tổng quát là bài NP-khó; với 3 màu, tham lam có thể kẹt và phải quay lui. Liệu ở đây có phải thử mọi cách không?
- **Quan sát mở khóa:** mỗi vườn có **tối đa 3 hàng xóm**. Ba hàng xóm chỉ "chiếm" được tối đa 3 trong 4 màu, nên **luôn còn ít nhất một màu trống**. Vậy dù ta tô theo thứ tự nào, khi tới một vườn, nó luôn chọn được màu hợp lệ: tham lam **không bao giờ kẹt**.
- Hệ quả: không cần BFS/DFS, không cần quay lui. Chỉ cần đi qua các vườn từ 1 đến `n`, mỗi vườn lấy màu nhỏ nhất mà các hàng xóm *đã tô* chưa dùng. Hàng xóm chưa tô (màu 0) không cản gì.
- Đây là một trường hợp của định lý quen thuộc: đồ thị có bậc lớn nhất `Δ` luôn tô được bằng `Δ + 1` màu bằng tham lam.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề; chuyển chỉ số từ 1-based sang 0-based.
- Khái niệm tô màu đồ thị, đồ thị hai phía ([785. Is Graph Bipartite?](#p0785) là tô 2 màu).
- Tư duy tham lam: khi nào một lựa chọn cục bộ không bao giờ gây bế tắc về sau.

### Ý tưởng và sơ đồ

Ví dụ 4 vườn nối thành vòng `1-2-3-4-1` cộng thêm hai đường chéo `1-3`, `2-4` (mỗi vườn có đúng 3 hàng xóm):

```mermaid
flowchart LR
    V1["vườn 1<br/>hàng xóm đã tô: không có<br/>→ màu 1"] --> V2["vườn 2<br/>đã dùng {1}<br/>→ màu 2"]
    V2 --> V3["vườn 3<br/>đã dùng {1, 2}<br/>→ màu 3"]
    V3 --> V4["vườn 4<br/>đã dùng {1, 2, 3}<br/>→ màu 4"]
```

Ngay cả trường hợp xấu nhất (đồ thị đầy đủ 4 đỉnh), màu thứ tư vẫn còn. Quy tắc cho từng vườn:

```mermaid
flowchart TD
    A["vườn g"] --> U["used = màu của các hàng xóm<br/>(tối đa 3 giá trị)"]
    U --> T["t = 1"]
    T --> Q{"t có trong used?"}
    Q -- "Có" --> I["t = t + 1"] --> Q
    Q -- "Không" --> S(["answer[g] = t<br/>(luôn có t ≤ 4)"])
```

### Các bước giải

1. Dựng danh sách kề từ các lối đi (trừ 1 cho mỗi số hiệu vườn).
2. Tạo mảng `answer` toàn 0 (chưa trồng).
3. Với mỗi vườn `g`: gom màu của các hàng xóm, chọn số nhỏ nhất trong `1..4` không có trong đó.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n + p) với p là số lối đi: mỗi vườn xét tối đa 3 hàng xóm và 4 màu.
- **Bộ nhớ:** O(n + p) cho danh sách kề.

### Sau bài này bạn nên biết

- Trước khi lo "bài này NP-khó", hãy đọc kỹ ràng buộc: giới hạn bậc ≤ 3 với 4 màu biến bài khó thành tham lam một lượt.
- Đồ thị bậc tối đa `Δ` luôn tô được bằng `Δ + 1` màu theo bất kỳ thứ tự duyệt nào.
- Có nhiều đáp án đúng; bộ kiểm thử dùng validator `gardenColors` kiểm tra độ dài, miền giá trị và hai đầu mỗi lối đi khác màu.
- Cẩn thận chỉ số 1-based trong đề so với mảng 0-based.

### Bài nâng cao gợi ý

- [785. Is Graph Bipartite?](#p0785): tô 2 màu, ở đây tham lam phải đi theo BFS/DFS và có thể thất bại.
- [886. Possible Bipartition](#p0886): cùng ý tô 2 màu, đầu vào là danh sách cặp "không ưa nhau".
- [207. Course Schedule](#p0207): một bài đồ thị khác trên danh sách kề, phát hiện chu trình bằng sắp xếp tô pô.
- [200. Number of Islands](#p0200): luyện duyệt đồ thị (DFS/BFS) trên lưới.

### Bài liên quan (cùng tag)

- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory)
- [886. Possible Bipartition](#p0886) (Breadth-First Search, Depth-First Search, Graph Coloring, Graph Theory)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p1061"></a>1061. Lexicographically Smallest Equivalent String

**Độ khó:** Trung bình · **Tag:** String, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-equivalent-string/) · [Lời giải 4 ngôn ngữ](../../medium/1061-lexicographically-smallest-equivalent-string/)

### Bài toán hỏi gì

Hai chuỗi cùng độ dài ghép các chữ cái theo từng vị trí thành từng cặp "tương đương". Quan hệ tương đương có tính phản xạ, đối xứng và bắc cầu. Hãy thay mỗi chữ trong chuỗi thứ ba bằng một chữ tương đương với nó sao cho kết quả nhỏ nhất theo thứ tự từ điển.

### Cách nghĩ

- **Ngây thơ:** dựng đồ thị 26 đỉnh, với mỗi chữ của chuỗi thứ ba chạy BFS/DFS tìm chữ nhỏ nhất cùng thành phần. Đúng, nhưng lặp lại công việc cho từng ký tự.
- **Quan sát 1:** "phản xạ, đối xứng, bắc cầu" nghĩa là các chữ cái được chia thành **các nhóm rời nhau** (thành phần liên thông). Mỗi cặp chỉ là một cạnh nối hai chữ.
- **Quan sát 2:** các ký tự của chuỗi kết quả độc lập với nhau. Muốn chuỗi nhỏ nhất theo từ điển, mỗi ký tự cứ lấy **chữ nhỏ nhất trong nhóm của nó**. Không có xung đột nào giữa các vị trí.
- Công cụ tự nhiên để gộp nhóm dần dần là **Union-Find (DSU)**. Mẹo nhỏ làm bài gọn hẳn: khi hợp hai nhóm, luôn cho **gốc nhỏ hơn làm cha**. Khi đó gốc của mỗi nhóm chính là chữ nhỏ nhất, và `find(c)` trả lời luôn câu hỏi.

### Kiến thức cần có trước

- Quan hệ tương đương và thành phần liên thông của đồ thị.
- Union-Find: `find` với nén đường đi, `union` nối hai gốc.
- [547. Number of Provinces](#p0547): bài nhập môn Union-Find.

### Ý tưởng và sơ đồ

Ví dụ `s1 = "parker"`, `s2 = "morris"`: các cặp `p-m, a-o, r-r, k-r, e-i, r-s`. Các nhóm thu được và gốc (chữ nhỏ nhất) của chúng:

```mermaid
flowchart LR
    subgraph G1["Nhóm gốc m"]
        Lm["m"] --- Lp["p"]
    end
    subgraph G2["Nhóm gốc a"]
        La["a"] --- Lo["o"]
    end
    subgraph G3["Nhóm gốc k"]
        Lk["k"] --- Lr["r"] --- Ls["s"]
    end
    subgraph G4["Nhóm gốc e"]
        Le["e"] --- Li["i"]
    end
```

Chuỗi `"parser"` đổi từng chữ về gốc nhóm: `p→m, a→a, r→k, s→k, e→e, r→k`, được `"makkek"`.

Quy tắc hợp nhóm giữ bất biến "gốc là chữ nhỏ nhất":

```mermaid
flowchart TD
    A["Cặp (x, y)"] --> B["rx = find(x), ry = find(y)"]
    B --> C{"rx = ry?"}
    C -- "Có" --> D["Đã cùng nhóm, bỏ qua"]
    C -- "Không" --> E["parent[max(rx, ry)] = min(rx, ry)"]
    E --> F["Gốc mới vẫn là chữ nhỏ nhất"]
```

### Các bước giải

1. Khởi tạo `parent[c] = c` cho 26 chữ cái.
2. Với mỗi vị trí `i`, tìm gốc của `s1[i]` và `s2[i]`; nếu khác nhau, gắn gốc lớn hơn vào gốc nhỏ hơn.
3. Dựng kết quả: mỗi ký tự `c` của `baseStr` thay bằng `find(c)`.

### Độ phức tạp

- **Thời gian:** O((n + m) · α(26)), thực tế là O(n + m) với `n` là độ dài `s1` và `m` là độ dài `baseStr`.
- **Bộ nhớ:** O(1) cho mảng 26 phần tử (không tính chuỗi kết quả).

### Sau bài này bạn nên biết

- Đề nói "phản xạ, đối xứng, bắc cầu" là tín hiệu rõ ràng của **Union-Find**.
- Có thể **chọn gốc có ý nghĩa** (nhỏ nhất, lớn nhất, ...) thay vì hợp theo kích thước: với 26 phần tử, cây không bao giờ sâu, và gốc trả lời luôn câu hỏi của đề.
- Khi các vị trí của chuỗi đầu ra độc lập, tối ưu từ điển = tối ưu từng vị trí.

### Bài nâng cao gợi ý

- [990. Satisfiability of Equality Equations](#p0990): Union-Find trên 26 chữ cái, kiểm tra mâu thuẫn giữa `==` và `!=`.
- [721. Accounts Merge](#p0721): gộp tài khoản theo email chung, Union-Find trên chuỗi.
- [839. Similar String Groups](#p0839): đếm nhóm chuỗi "giống nhau" theo quan hệ bắc cầu.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (String, Union-Find)
- [721. Accounts Merge](#p0721) (String, Union-Find)
- [839. Similar String Groups](#p0839) (String, Union-Find)
- [990. Satisfiability of Equality Equations](#p0990) (String, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (String, Union-Find)
- [2157. Groups of Strings](05-toan-va-bit.md#p2157) (String, Union-Find)

---

## <a id="p1091"></a>1091. Shortest Path in Binary Matrix

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-in-binary-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/1091-shortest-path-in-binary-matrix/)

### Bài toán hỏi gì

Cho lưới vuông gồm ô 0 (đi được) và ô 1 (chặn). Tìm số ô trên đường đi ngắn nhất từ góc trên trái tới góc dưới phải, được đi sang 8 ô kề (cả đường chéo) và chỉ qua ô 0. Không có đường thì trả `-1`.

### Cách nghĩ

- **Ngây thơ:** DFS thử mọi đường rồi lấy đường ngắn nhất. Số đường đi tăng theo hàm mũ, và DFS gặp đích lần đầu chưa chắc đã là ngắn nhất.
- **Nhận dạng:** mỗi bước đi đều có **cùng chi phí** (1 ô). Lưới là một đồ thị không trọng số: ô là đỉnh, hai ô kề nhau (8 hướng) là cạnh. Đường ngắn nhất trên đồ thị không trọng số chính là sân nhà của **BFS**.
- **Vì sao BFS đúng?** BFS lấy các ô ra theo từng "lớp" khoảng cách: mọi ô cách 1 bước, rồi mọi ô cách 2 bước... Khi lần đầu lấy ra ô đích, khoảng cách của nó chắc chắn nhỏ nhất, vì mọi ô gần hơn đã được xử lý trước.
- **Chi tiết quan trọng:** đánh dấu đã thăm **ngay khi đưa vào hàng đợi**, không phải khi lấy ra. Nếu đợi lúc lấy ra, một ô có thể bị đưa vào hàng đợi nhiều lần từ nhiều hàng xóm, làm hàng đợi phình to.
- Ca biên: ô xuất phát hoặc ô đích bị chặn thì trả `-1` ngay; lưới 1×1 với ô 0 cho đáp án 1 (đường đi gồm một ô).

### Kiến thức cần có trước

- Hàng đợi (queue) và BFS trên đồ thị.
- Duyệt lưới như đồ thị, liệt kê hàng xóm bằng hai vòng lặp `dr, dc ∈ {-1, 0, 1}`.
- Bài BFS nhiều nguồn trên lưới như [994. Rotting Oranges](#p0994).

### Ý tưởng và sơ đồ

Ví dụ lưới 3×3:

```
0 0 0
1 1 0
1 1 0
```

Các lớp BFS (số trong ngoặc là số ô trên đường tới đó):

```mermaid
flowchart LR
    A["(0,0)<br/>1"] --> B["(0,1)<br/>2"]
    B --> C["(0,2) và (1,2)<br/>3"]
    C --> D["(2,2)<br/>4 → đích"]
```

`(1,2)` được thêm từ `(0,1)` theo đường chéo nên cũng ở lớp 3; từ đó `(2,2)` ở lớp 4. Đáp án 4.

Vòng lặp BFS:

```mermaid
flowchart TD
    S{"Ô đầu hoặc ô đích bị chặn?"} -- "Có" --> NO(["-1"])
    S -- "Không" --> Q["Đánh dấu (0,0), đưa (0,0,1) vào hàng đợi"]
    Q --> P{"Hàng đợi rỗng?"}
    P -- "Có" --> NO
    P -- "Không" --> POP["Lấy (r, c, d)"]
    POP --> T{"Là ô đích?"}
    T -- "Có" --> YES(["Trả d"])
    T -- "Không" --> NB["Mỗi hàng xóm 8 hướng trong lưới, còn là 0:<br/>đánh dấu, đưa (nr, nc, d + 1) vào"]
    NB --> P
```

### Các bước giải

1. Nếu `grid[0][0]` hoặc `grid[n-1][n-1]` bằng 1, trả `-1`.
2. Đánh dấu ô đầu (gán 1) và đưa `(0, 0, 1)` vào hàng đợi.
3. Lấy một phần tử; nếu là ô đích, trả khoảng cách của nó.
4. Với mỗi trong 8 hàng xóm nằm trong lưới và còn bằng 0: đánh dấu và đưa vào hàng đợi với khoảng cách + 1.
5. Hàng đợi rỗng mà chưa tới đích thì trả `-1`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô vào hàng đợi nhiều nhất một lần, mỗi ô xét 8 hàng xóm.
- **Bộ nhớ:** O(n²) cho hàng đợi (dấu đã thăm ghi thẳng vào lưới).

### Sau bài này bạn nên biết

- **Đồ thị không trọng số + đường ngắn nhất = BFS.** Có trọng số khác nhau thì chuyển sang Dijkstra.
- Đánh dấu khi đưa vào hàng đợi, không phải khi lấy ra.
- Ghi dấu thẳng vào lưới tiết kiệm bộ nhớ nhưng làm thay đổi đầu vào; nếu cần giữ nguyên, dùng mảng `visited` riêng.
- Đọc kỹ cách đếm độ dài: ở đây đếm **số ô**, không phải số bước, nên ô đầu tính là 1.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): duyệt lưới bằng BFS/DFS, bài nền tảng.
- [994. Rotting Oranges](#p0994): BFS nhiều nguồn, đếm số lớp.
- [127. Word Ladder](#p0127): BFS trên đồ thị ẩn mà các cạnh phải tự sinh ra.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (vị trí + số lần phá chặn còn lại).

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1129"></a>1129. Shortest Path with Alternating Colors

**Độ khó:** Trung bình · **Tag:** Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-with-alternating-colors/) · [Lời giải 4 ngôn ngữ](../../medium/1129-shortest-path-with-alternating-colors/)

### Bài toán hỏi gì

Một đồ thị có hướng với các đỉnh `0..n-1` có hai loại cạnh: đỏ và xanh (có thể có khuyên và cạnh song song). Với mỗi đỉnh, tìm độ dài đường đi ngắn nhất từ đỉnh 0 mà màu các cạnh **xen kẽ** nhau, hoặc `-1` nếu không tồn tại.

### Cách nghĩ

- **Thử BFS thường:** BFS trên đỉnh, đánh dấu mỗi đỉnh đã thăm một lần. Sai! Đến một đỉnh bằng cạnh đỏ và đến nó bằng cạnh xanh cho ra **các bước tiếp theo khác nhau**: lần trước chỉ đi tiếp được cạnh xanh, lần sau chỉ đi tiếp được cạnh đỏ. Nếu đánh dấu đỉnh ngay lần đầu, ta có thể chặn mất con đường duy nhất tới đỉnh khác.
- **Câu hỏi mở khóa:** "điều gì quyết định tương lai của một bước đi?" Không chỉ đỉnh đang đứng mà còn **màu cạnh vừa đi**. Vậy hãy đưa màu đó vào trạng thái: `(đỉnh, màu cuối)`.
- **Mở rộng đồ thị trạng thái:** có `2n` trạng thái; từ `(u, đỏ)` chỉ được đi cạnh xanh tới `(v, xanh)` và ngược lại. Mọi cạnh có độ dài 1, nên **BFS** trên đồ thị trạng thái cho khoảng cách ngắn nhất.
- **Điểm xuất phát:** đỉnh 0 chưa đi cạnh nào, nên cạnh đầu tiên được chọn màu nào cũng được. Cách gọn nhất là cho cả `(0, đỏ)` và `(0, xanh)` vào hàng đợi từ đầu.
- **Đáp án của một đỉnh** là khoảng cách của trạng thái đầu tiên (trong hai trạng thái của nó) được BFS chạm tới.

### Kiến thức cần có trước

- BFS và tính chất: lần đầu chạm tới một trạng thái là khoảng cách ngắn nhất (đồ thị không trọng số).
- Danh sách kề cho đồ thị có hướng.
- Kỹ thuật **mở rộng trạng thái** (state augmentation), như BFS trong lưới [1091. Shortest Path in Binary Matrix](#p1091) nhưng thêm một chiều thông tin.

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, cạnh đỏ `0 → 1`, cạnh xanh `1 → 2`. Đồ thị trạng thái mà BFS duyệt:

```mermaid
flowchart LR
    R0["(0, đỏ)<br/>d=0"] -- "cần cạnh xanh từ 0" --> X1["không có cạnh nào"]
    B0["(0, xanh)<br/>d=0"] -- "đỏ 0→1" --> R1["(1, đỏ)<br/>d=1"]
    R1 -- "xanh 1→2" --> B2["(2, xanh)<br/>d=2"]
```

Kết quả `[0, 1, 2]`. Nếu cạnh `1 → 2` cũng là màu đỏ, từ `(1, đỏ)` không đi tiếp được và đỉnh 2 nhận `-1`.

Vì sao phải giữ màu trong trạng thái: một đỉnh có thể cần được thăm hai lần.

```mermaid
flowchart TD
    A["Đến đỉnh v bằng cạnh đỏ"] --> A2["Chỉ đi tiếp bằng cạnh xanh"]
    B["Đến đỉnh v bằng cạnh xanh"] --> B2["Chỉ đi tiếp bằng cạnh đỏ"]
    A2 --> C{"Đánh dấu theo đỉnh?"}
    B2 --> C
    C -- "Có" --> W(["Lần đến thứ hai bị bỏ:<br/>có thể mất đường đi"])
    C -- "Theo (đỉnh, màu)" --> OK(["Giữ đủ cả hai khả năng"])
```

### Các bước giải

1. Dựng hai danh sách kề: `adj[0]` cho cạnh đỏ, `adj[1]` cho cạnh xanh.
2. Đánh dấu `(0, đỏ)` và `(0, xanh)` đã thăm, đưa cả hai vào hàng đợi với khoảng cách 0; `answer[0] = 0`, các đỉnh khác `-1`.
3. Lấy `(u, last, d)` ra; màu tiếp theo là `nxt = 1 - last`. Với mỗi `v` trong `adj[nxt][u]` mà `(v, nxt)` chưa thăm: đánh dấu, gán `answer[v] = d + 1` nếu còn `-1`, rồi đưa vào hàng đợi.
4. Khi hàng đợi rỗng, trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n + r + b), mỗi trạng thái được mở rộng một lần và mỗi cạnh chỉ được xét từ một màu trạng thái.
- **Bộ nhớ:** O(n + r + b) cho danh sách kề, bảng đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- Khi "được đi tiếp hay không" phụ thuộc vào **lịch sử gần nhất** (màu cạnh cuối, số lần phá tường còn lại, chìa khóa đang giữ...), hãy đưa thông tin đó vào trạng thái BFS.
- Số trạng thái nhân lên theo kích thước thông tin thêm vào; ở đây chỉ gấp đôi nên vẫn rất rẻ.
- Khuyên và cạnh song song không gây khó khăn vì đã có bảng đánh dấu theo trạng thái.

### Bài nâng cao gợi ý

- [1091. Shortest Path in Binary Matrix](#p1091): BFS cơ bản trên lưới để ôn lại nền tảng.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): trạng thái `(ô, số lần phá tường còn lại)`.
- [864. Shortest Path to Get All Keys](#p0864): trạng thái `(ô, mặt nạ chìa khóa)`, mở rộng mạnh hơn.
- [787. Cheapest Flights Within K Stops](#p0787): thêm số điểm dừng vào trạng thái, lần này có trọng số.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Graph Theory)

---

## <a id="p1162"></a>1162. As Far from Land as Possible

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/as-far-from-land-as-possible/) · [Lời giải 4 ngôn ngữ](../../medium/1162-as-far-from-land-as-possible/)

### Bài toán hỏi gì

Cho lưới vuông gồm ô đất (1) và ô nước (0). Với mỗi ô nước, xét khoảng cách Manhattan đến ô đất gần nhất; hãy trả về giá trị lớn nhất của khoảng cách đó. Nếu lưới không có đất hoặc không có nước, trả `-1`.

### Cách nghĩ

- **Ngây thơ:** với mỗi ô nước, chạy BFS (hoặc duyệt mọi ô đất) để tìm đất gần nhất. Có n² ô nước, mỗi lần tốn n², tổng O(n⁴): quá chậm khi n = 100.
- **Đảo góc nhìn:** thay vì hỏi "từ ô nước này, đất gần nhất ở đâu?", hãy để **mọi ô đất cùng lan ra một lúc**, như nước loang từ nhiều nguồn. Mỗi ô nước bị chạm tới lần đầu đúng ở bước bằng khoảng cách đến đất gần nhất của nó.
- Đó là **BFS đa nguồn**: cho tất cả ô đất vào hàng đợi với khoảng cách 0 ngay từ đầu. Vì BFS đi theo thứ tự khoảng cách không giảm, ô nước cuối cùng được chạm tới là ô xa đất nhất.
- Vì sao bước BFS bằng khoảng cách Manhattan? Lưới không có vật cản, đi 4 hướng, nên đường ngắn nhất giữa hai ô đúng bằng `|dr| + |dc|`.
- Thẻ DP cũng gợi ý một cách khác: hai lượt quét (trên-trái rồi dưới-phải) tính khoảng cách gần nhất; nhưng BFS đa nguồn trực quan hơn.

### Kiến thức cần có trước

- BFS trên lưới 4 hướng, đánh dấu ô đã thăm.
- Khoảng cách Manhattan.
- BFS là thuật toán đường đi ngắn nhất khi mọi cạnh có trọng số 1.

### Ý tưởng và sơ đồ

Ví dụ lưới 3×3 chỉ có đất ở góc trên trái. Mỗi "sóng" gồm các ô có cùng khoảng cách đến đất:

```mermaid
flowchart LR
    W0["Sóng 0:<br/>(0,0)"] --> W1["Sóng 1:<br/>(0,1), (1,0)"]
    W1 --> W2["Sóng 2:<br/>(0,2), (1,1), (2,0)"]
    W2 --> W3["Sóng 3:<br/>(1,2), (2,1)"]
    W3 --> W4["Sóng 4:<br/>(2,2)"]
    W4 --> R(["Ô cuối có khoảng cách 4 → trả 4"])
```

So sánh hai cách tư duy:

```mermaid
flowchart TD
    Q{"Cần khoảng cách<br/>đến nguồn GẦN NHẤT<br/>cho nhiều ô?"} -- "BFS từ từng ô" --> S["n² lần BFS<br/>O(n⁴)"]
    Q -- "BFS đa nguồn" --> F["Mọi nguồn vào hàng đợi cùng lúc<br/>một lần BFS, O(n²)"]
```

### Các bước giải

1. Tạo mảng `dist` toàn `-1`; cho mọi ô đất vào hàng đợi với `dist = 0`.
2. Nếu hàng đợi rỗng (không có đất) hoặc chứa đủ n² ô (không có nước), trả `-1`.
3. Lấy ô ra theo thứ tự BFS; với mỗi ô kề chưa thăm, gán `dist` bằng `dist` hiện tại cộng 1, đưa vào hàng đợi, và ghi nhận làm đáp án.
4. Khi hàng đợi rỗng, khoảng cách cuối cùng được gán là đáp án.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô vào hàng đợi đúng một lần.
- **Bộ nhớ:** O(n²) cho `dist` và hàng đợi.

### Sau bài này bạn nên biết

- **BFS đa nguồn**: khi cần "khoảng cách đến nguồn gần nhất" cho mọi ô, cho tất cả nguồn vào hàng đợi từ đầu.
- Đảo chiều bài toán (từ đích lan ra thay vì từ từng ô đi tìm) thường giảm một bậc độ phức tạp.
- Xử lý riêng hai trường hợp biên: không có nguồn, hoặc không có ô cần tính.
- Đánh dấu đã thăm **ngay lúc đưa vào hàng đợi**, không đợi lúc lấy ra, để tránh một ô vào hàng đợi nhiều lần.

### Bài nâng cao gợi ý

- [994. Rotting Oranges](#p0994): BFS đa nguồn, đếm số phút đến khi lan hết.
- [542. 01 Matrix](#p0542): cùng ý tưởng, nhưng trả về khoảng cách cho mọi ô.
- [1765. Map of Highest Peak](#p1765): BFS đa nguồn từ ô nước để gán độ cao.
- [934. Shortest Bridge](#p0934): tìm một đảo rồi BFS đa nguồn từ cả đảo sang đảo kia.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [542. 01 Matrix](#p0542) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [773. Sliding Puzzle](#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2556. Disconnect Path in a Binary Matrix by at Most One Flip](10-quy-hoach-dong.md#p2556) (Array, Breadth-First Search, Dynamic Programming, Matrix)
- [2617. Minimum Number of Visited Cells in a Grid](#p2617) (Array, Breadth-First Search, Dynamic Programming, Matrix)

---

## <a id="p1192"></a>1192. Critical Connections in a Network

**Độ khó:** Khó · **Tag:** Depth-First Search, Graph Theory, Biconnected Component, Bridge (Graph) · [Đề bài trên LeetCode](https://leetcode.com/problems/critical-connections-in-a-network/) · [Lời giải 4 ngôn ngữ](../../hard/1192-critical-connections-in-a-network/)

### Bài toán hỏi gì

Có `n` máy chủ nối với nhau thành một mạng vô hướng, liên thông. Một kết nối là "then chốt" nếu cắt nó đi thì có những máy không còn liên lạc được với nhau. Liệt kê mọi kết nối then chốt (thứ tự tùy ý). Trong lý thuyết đồ thị, đây chính là các **cầu (bridge)**.

### Cách nghĩ

- **Ngây thơ:** lần lượt bỏ từng cạnh rồi chạy BFS/DFS kiểm tra còn liên thông không: O(E · (V + E)). Với 10⁵ cạnh thì quá chậm.
- **Câu hỏi mở khóa:** khi nào một cạnh **không** phải cầu? Khi nó nằm trên một **chu trình**: bỏ nó đi vẫn còn đường vòng. Vậy cầu là cạnh không thuộc chu trình nào. Làm sao phát hiện chu trình chỉ bằng **một** lượt DFS?
- Chạy DFS, đánh số thứ tự thăm `disc[u]` (thời điểm phát hiện). Các cạnh DFS chia thành **cạnh cây** (đi xuống đỉnh mới) và **cạnh ngược** (nối tới một tổ tiên đã thăm). Mỗi cạnh ngược khép một chu trình.
- Định nghĩa `low[u]`: thời điểm phát hiện **nhỏ nhất** mà cây con của `u` "với tới" được, khi đi xuống bằng cạnh cây và dùng tối đa **một** cạnh ngược (không đi ngược lại đúng cạnh vừa dùng để vào `u`).
- **Điều kiện cầu:** cạnh cây `p → u` là cầu khi và chỉ khi `low[u] > disc[p]`. Nghĩa là: từ cây con của `u`, không có cách nào leo lên tới `p` hoặc cao hơn ngoài chính cạnh `p - u`. Cắt nó là cây con bị cô lập.
- `low` được tính từ dưới lên: `low[u] = min(disc[u], disc[v] với mỗi cạnh ngược u - v, low[c] với mỗi con c)`. Đây là thuật toán **Tarjan** tìm cầu, chạy O(V + E).
- **Chi tiết thực tế:** `n` tới 10⁵, một đồ thị dạng đường thẳng khiến đệ quy sâu 10⁵ tầng, dễ tràn ngăn xếp (Python mặc định giới hạn khoảng 1000). Lời giải trong repo viết DFS **bằng ngăn xếp tự quản**: mỗi khung lưu đỉnh, cạnh đã dùng để vào, và vị trí kế tiếp trong danh sách kề. Khi một khung bị lấy ra, ta "trả kết quả" `low[u]` cho đỉnh cha ngay trên ngăn xếp.
- Bỏ qua cạnh cha theo **mã cạnh** thay vì theo đỉnh cha: an toàn cả khi đồ thị có cạnh song song (hai cạnh nối cùng hai đỉnh thì không cạnh nào là cầu).

### Kiến thức cần có trước

- DFS trên đồ thị vô hướng, danh sách kề: ví dụ [133. Clone Graph](#p0133) hoặc [200. Number of Islands](#p0200).
- Khái niệm cạnh cây và cạnh ngược trong cây DFS.
- Chuyển đệ quy thành vòng lặp với ngăn xếp tường minh (như duyệt cây không đệ quy ở [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094)).

### Ý tưởng và sơ đồ

Đồ thị mẫu: tam giác `0 - 1 - 2 - 0` và cạnh `1 - 3`. DFS từ 0 (đường liền là cạnh cây, đường chấm là cạnh ngược):

```mermaid
flowchart TD
    N0["0<br/>disc=0, low=0"] --> N1["1<br/>disc=1, low=0"]
    N1 --> N2["2<br/>disc=2, low=0"]
    N2 -. "cạnh ngược tới 0" .-> N0
    N1 --> N3["3<br/>disc=3, low=3"]
```

- Cạnh `1 → 2`: `low[2] = 0`, không lớn hơn `disc[1] = 1`, nên không phải cầu (2 leo được lên 0 qua cạnh ngược).
- Cạnh `0 → 1`: `low[1] = 0`, không lớn hơn `disc[0] = 0`, không phải cầu.
- Cạnh `1 → 3`: `low[3] = 3 > disc[1] = 1`: **cầu**. Đáp án `[[1, 3]]`.

Xử lý mỗi bước trong DFS lặp:

```mermaid
flowchart TD
    T["Khung đỉnh u trên đỉnh ngăn xếp"] --> Q{"u còn cạnh chưa xét?"}
    Q -- "Có: cạnh e tới v" --> P{"e là cạnh vào u?"}
    P -- "Có" --> T
    P -- "Không" --> V{"v đã thăm?"}
    V -- "Chưa" --> PUSH["disc[v] = low[v] = timer++<br/>đẩy khung v"] --> T
    V -- "Rồi" --> BACK["low[u] = min(low[u], disc[v])"] --> T
    Q -- "Hết" --> POP["Lấy khung u ra; cha là p"]
    POP --> UPD["low[p] = min(low[p], low[u])"]
    UPD --> B{"low[u] > disc[p]?"}
    B -- "Có" --> BR["Ghi cầu [p, u]"]
    B -- "Không" --> NX["Tiếp tục với khung p"]
```

### Các bước giải

1. Dựng danh sách kề lưu cặp `(đỉnh kề, mã cạnh)`.
2. Với mỗi đỉnh chưa thăm, bắt đầu DFS: gán `disc = low = timer++`, đẩy khung `(đỉnh, -1, 0)`.
3. Ở khung đỉnh `u`, xét cạnh kế tiếp `(v, e)`: bỏ qua nếu `e` là cạnh vào `u`; nếu `v` chưa thăm thì gán thời điểm và đẩy khung mới; nếu đã thăm thì `low[u] = min(low[u], disc[v])`.
4. Khi `u` hết cạnh: lấy khung ra, cập nhật `low[p]` của cha, và ghi cầu `[p, u]` nếu `low[u] > disc[p]`.
5. Trả về danh sách cầu.

### Độ phức tạp

- **Thời gian:** O(V + E), mỗi đỉnh vào và ra ngăn xếp một lần, mỗi cạnh được xét hai lần (mỗi đầu một lần).
- **Bộ nhớ:** O(V + E) cho danh sách kề, các mảng `disc`, `low` và ngăn xếp.

### Sau bài này bạn nên biết

- Cầu là cạnh không nằm trên chu trình nào; DFS với `disc`/`low` phát hiện điều đó trong một lượt.
- Cùng bộ `disc`/`low` tìm được **khớp (articulation point)**: đỉnh `p` (không phải gốc) là khớp khi có con `u` với `low[u] >= disc[p]`; gốc là khớp khi có từ hai con trong cây DFS trở lên. Chú ý `>=` cho khớp và `>` cho cầu.
- Với đồ thị lớn, hãy viết DFS lặp hoặc tăng giới hạn đệ quy; đừng để lời giải đúng bị chết vì tràn ngăn xếp.
- Bỏ qua cạnh cha theo mã cạnh để xử lý đúng cạnh song song.

### Bài nâng cao gợi ý

- [1568. Minimum Number of Days to Disconnect Island](#p1568): đáp án chỉ là 0, 1 hoặc 2; ô "khớp" (articulation point) cho biết khi nào là 1.
- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489): cũng hỏi cạnh nào "then chốt", nhưng với cây khung nhỏ nhất.
- [547. Number of Provinces](#p0547): nền tảng đếm thành phần liên thông bằng DFS hoặc Union-Find.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Depth-First Search, Graph Theory)

---

## <a id="p1202"></a>1202. Smallest String With Swaps

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-string-with-swaps/) · [Lời giải 4 ngôn ngữ](../../medium/1202-smallest-string-with-swaps/)

### Bài toán hỏi gì

Cho một chuỗi và danh sách các cặp chỉ số; mỗi cặp cho phép đổi chỗ hai ký tự ở hai vị trí đó, bao nhiêu lần cũng được. Tìm chuỗi nhỏ nhất theo thứ tự từ điển có thể tạo ra.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi phép đổi, duyệt toàn bộ các chuỗi đạt được: số trạng thái có thể lên tới n!, không khả thi.
- **Câu hỏi mở khóa:** với các cặp đã cho, những vị trí nào **thực sự trao đổi được ký tự** với nhau? Nếu đổi được `0 ↔ 3` và `3 ↔ 2` thì bằng cách đổi qua trung gian, ký tự ở 0 cũng đi tới được vị trí 2.
- Xem mỗi chỉ số là một đỉnh, mỗi cặp là một cạnh. Trong một **thành phần liên thông**, các phép đổi dọc theo cạnh sinh ra được **mọi hoán vị** của các ký tự trong thành phần đó. Còn giữa hai thành phần khác nhau thì không ký tự nào đi qua được.
- Vậy bài toán tách thành các bài nhỏ độc lập: với mỗi thành phần, muốn chuỗi nhỏ nhất thì đặt các ký tự **đã sắp xếp tăng dần** vào các vị trí **tăng dần** của thành phần đó. Đây là tham lam đúng vì vị trí nhỏ hơn có ảnh hưởng lớn hơn tới thứ tự từ điển.
- Tìm thành phần liên thông: DFS/BFS hay **union-find** đều được; union-find gọn vì dữ liệu cho dưới dạng danh sách cạnh.

### Kiến thức cần có trước

- Đồ thị, thành phần liên thông.
- Union-find (disjoint set union) với nén đường đi.
- So sánh chuỗi theo thứ tự từ điển; sắp xếp.

### Ý tưởng và sơ đồ

Ví dụ `s = "dcab"`, cặp `[0,3]`, `[1,2]`, `[0,2]`: mọi chỉ số nối thành một thành phần.

```mermaid
flowchart LR
    I0["0: d"] --- I3["3: b"]
    I1["1: c"] --- I2["2: a"]
    I0 --- I2
```

Cả bốn vị trí cùng một thành phần, nên sắp xếp toàn bộ ký tự: `abcd`.

Nếu chỉ có hai cặp `[0,3]` và `[1,2]`, ta có hai thành phần:

```mermaid
flowchart TD
    S["s = d c a b"] --> G1["Nhóm {0, 3}: ký tự d, b<br/>sắp xếp: b, d"]
    S --> G2["Nhóm {1, 2}: ký tự c, a<br/>sắp xếp: a, c"]
    G1 --> W1["vị trí 0 = b, vị trí 3 = d"]
    G2 --> W2["vị trí 1 = a, vị trí 2 = c"]
    W1 --> R(["bacd"])
    W2 --> R
```

### Các bước giải

1. Khởi tạo union-find cho `n` chỉ số; hợp hai đầu của mỗi cặp.
2. Duyệt `i` từ 0 đến `n - 1`, thêm `i` vào nhóm của gốc `find(i)`. Vì duyệt tăng dần nên chỉ số trong mỗi nhóm đã có thứ tự.
3. Với mỗi nhóm: lấy các ký tự tại các chỉ số của nhóm, sắp xếp, rồi ghi lần lượt trở lại các chỉ số đó.
4. Ghép mảng ký tự thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n + m·α(n)) với `m` cặp: union-find gần tuyến tính, phần sắp xếp chiếm ưu thế.
- **Bộ nhớ:** O(n) cho mảng cha, các nhóm và kết quả.

### Sau bài này bạn nên biết

- "Đổi chỗ bao nhiêu lần cũng được" trên các cặp cố định gần như luôn có nghĩa là: **trong mỗi thành phần liên thông, sắp xếp tùy ý**.
- Mẫu **gom nhóm bằng union-find rồi xử lý từng nhóm** xuất hiện rất nhiều trong bài đồ thị.
- Cặp `[i, i]` hay cặp lặp lại không gây hại: union-find tự bỏ qua.
- Có thể thay sắp xếp bằng đếm 26 chữ cái cho mỗi nhóm để đạt O(n) phần ghi lại, nhưng sắp xếp đã đủ nhanh.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): bài nhập môn đếm thành phần liên thông bằng union-find.
- [721. Accounts Merge](#p0721): gom nhóm bằng union-find rồi sắp xếp trong từng nhóm, rất giống bài này.
- [1722. Minimize Hamming Distance After Swap Operations](#p1722): cùng mô hình cặp đổi chỗ, nhưng so khớp với một mảng đích trong mỗi thành phần.
- [839. Similar String Groups](#p0839): thành phần liên thông giữa các chuỗi, cạnh được định nghĩa bằng phép đổi hai ký tự.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Sorting, String, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, String, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, String, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p1203"></a>1203. Sort Items by Groups Respecting Dependencies

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/) · [Lời giải 4 ngôn ngữ](../../hard/1203-sort-items-by-groups-respecting-dependencies/)

### Bài toán hỏi gì

Có `n` món đồ, mỗi món thuộc một nhóm (hoặc không thuộc nhóm nào), cùng một danh sách quy tắc "món `j` phải đứng trước món `i`". Hãy xếp tất cả thành một hàng sao cho mọi quy tắc được giữ và các món cùng nhóm đứng liền nhau thành một khối. Nếu không xếp được thì trả về danh sách rỗng.

### Cách nghĩ

- **Nếu bỏ ràng buộc nhóm**, đây chỉ là sắp xếp tô-pô quen thuộc trên đồ thị món đồ ([210. Course Schedule II](#p0210)). Cái khó là yêu cầu "cùng nhóm thì liền nhau": một thứ tự tô-pô bất kỳ có thể xen món nhóm A vào giữa khối nhóm B.
- **Thử ngây thơ:** sinh thứ tự tô-pô rồi "dồn" các món cùng nhóm lại. Dồn có thể phá vỡ quy tắc giữa hai nhóm, và sửa lại thì rối. Cần nhìn bài toán theo cấu trúc của đáp án.
- **Câu hỏi then chốt:** một đáp án hợp lệ trông như thế nào? Nó là một **dãy các khối nhóm**, và trong mỗi khối là một **dãy các món**. Hai tầng này độc lập với nhau:
  - Quy tắc `j trước i` với `j`, `i` **khác nhóm** chỉ nói một điều: khối của nhóm `j` phải đứng trước khối của nhóm `i`. Đó là một cạnh giữa hai nhóm.
  - Quy tắc `j trước i` **cùng nhóm** chỉ ảnh hưởng thứ tự bên trong khối đó.
- Vậy ta cần **hai lần sắp xếp tô-pô**: một trên đồ thị nhóm, một trên đồ thị món. Có chu trình ở bất kỳ tầng nào thì vô nghiệm.
- **Mẹo gộp trường hợp đặc biệt:** món không có nhóm (`-1`) được cấp một nhóm riêng chỉ có mình nó (`m, m+1, ...`). Sau đó mọi món đều có nhóm, không còn nhánh `if` lắt nhắt.
- **Ghép hai tầng:** duyệt thứ tự tô-pô của các món, thả từng món vào "xô" của nhóm nó. Mỗi xô là một dãy con của thứ tự tô-pô hợp lệ nên vẫn tôn trọng mọi quy tắc bên trong nhóm. Cuối cùng nối các xô theo thứ tự tô-pô của nhóm.
- **Một cái bẫy:** đồ thị món không có chu trình chưa đủ. Ví dụ nhóm 0 = {0, 2}, nhóm 1 = {1, 3}, quy tắc 0 → 1 → 2: không có chu trình giữa các món, nhưng nhóm 0 → nhóm 1 → nhóm 0 là chu trình, nên không thể giữ hai khối liền nhau.

### Kiến thức cần có trước

- Sắp xếp tô-pô bằng thuật toán Kahn (đếm bậc vào, hàng đợi các đỉnh bậc 0) và cách phát hiện chu trình: [207. Course Schedule](#p0207), [210. Course Schedule II](#p0210).
- Biểu diễn đồ thị có hướng bằng danh sách kề.
- Ý tưởng "nén" nhiều đỉnh thành một siêu đỉnh (ở đây: nhóm).

### Ý tưởng và sơ đồ

Luồng tổng thể:

```mermaid
flowchart TD
    A["Cấp nhóm riêng cho mỗi món có group = -1"] --> B["Với mỗi quy tắc j trước i:<br/>thêm cạnh j → i vào đồ thị món"]
    B --> C{"group[j] khác group[i]?"}
    C -- "Có" --> D["thêm cạnh group[j] → group[i]<br/>vào đồ thị nhóm"]
    C -- "Không" --> E["chỉ ảnh hưởng bên trong khối"]
    D --> F["Kahn trên đồ thị món và đồ thị nhóm"]
    E --> F
    F --> G{"Tầng nào có chu trình?"}
    G -- "Có" --> H(["trả về []"])
    G -- "Không" --> I["Thả món vào xô theo thứ tự tô-pô món"]
    I --> J(["Nối các xô theo thứ tự tô-pô nhóm"])
```

Ví dụ mẫu: `n = 8`, `m = 2`, `group = [-1,-1,1,0,0,1,0,-1]`, quy tắc: 6 trước 1, 5 trước 2, 6 trước 3, 3 và 6 trước 4. Các món 0, 1, 7 không có nhóm nên nhận nhóm 2, 3, 4. Đồ thị nhóm thu được:

```mermaid
flowchart LR
    G0["nhóm 0<br/>{3, 4, 6}"] -- "6 trước 1" --> G3["nhóm 3<br/>{1}"]
    G1["nhóm 1<br/>{2, 5}"]
    G2["nhóm 2<br/>{0}"]
    G4["nhóm 4<br/>{7}"]
    G0 -. "bên trong khối:<br/>6 → 3 → 4" .-> G0
    G1 -. "bên trong khối:<br/>5 → 2" .-> G1
```

Một thứ tự nhóm hợp lệ: 0, 1, 2, 4, 3. Bên trong nhóm 0 lấy 6, 3, 4; nhóm 1 lấy 5, 2. Kết quả `[6, 3, 4, 5, 2, 0, 7, 1]`. Đáp án không duy nhất, nên bộ kiểm thử dùng một bộ kiểm tra riêng: nó tự xác định có lời giải hay không, rồi kiểm tra kết quả là hoán vị, các nhóm liền khối và mọi quy tắc được giữ.

### Các bước giải

1. Với mỗi món có `group[i] = -1`, gán `group[i] = m` rồi tăng `m`.
2. Dựng đồ thị món (cạnh `j → i`) và đồ thị nhóm (cạnh `group[j] → group[i]` khi hai nhóm khác nhau), đếm bậc vào cho cả hai.
3. Chạy Kahn trên từng đồ thị. Nếu một lần không xếp được đủ đỉnh, trả về `[]`.
4. Duyệt thứ tự món, đưa mỗi món vào xô `group[món]`.
5. Duyệt thứ tự nhóm, nối các xô lại và trả về.

### Độ phức tạp

- **Thời gian:** O(n + m + E) với E là tổng số quy tắc: dựng hai đồ thị và hai lần Kahn đều tuyến tính.
- **Bộ nhớ:** O(n + m + E) cho danh sách kề, mảng bậc vào và các xô.

### Sau bài này bạn nên biết

- Khi đáp án có **cấu trúc hai tầng** (khối rồi phần tử trong khối), hãy tách ràng buộc theo tầng và giải từng tầng riêng.
- Cạnh giữa hai phần tử khác nhóm "nâng lên" thành cạnh giữa hai nhóm; cạnh cùng nhóm thì bỏ qua ở tầng nhóm (không được thêm khuyên `g → g`, nếu không Kahn sẽ báo chu trình giả).
- Cấp nhóm riêng cho phần tử "lẻ loi" là một mẹo chuẩn hóa dữ liệu giúp mã gọn.
- Cạnh trùng lặp giữa hai nhóm không sao với Kahn, miễn là bậc vào được đếm cùng số lần.
- Phải kiểm tra chu trình ở **cả hai** tầng.

### Bài nâng cao gợi ý

- [210. Course Schedule II](#p0210): sắp xếp tô-pô một tầng, nền tảng của bài này.
- [2392. Build a Matrix With Conditions](#p2392): hai lần sắp xếp tô-pô độc lập (hàng và cột) rồi ghép kết quả.
- [1857. Largest Color Value in a Directed Graph](#p1857): Kahn kết hợp quy hoạch động trên DAG, vẫn phải phát hiện chu trình.
- [802. Find Eventual Safe States](#p0802): phân tích chu trình trên đồ thị có hướng bằng Kahn trên đồ thị ngược.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [2192. All Ancestors of a Node in a Directed Acyclic Graph](#p2192) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [797. All Paths From Source to Target](#p0797) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)

---

## <a id="p1210"></a>1210. Minimum Moves to Reach Target with Rotations

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/) · [Lời giải 4 ngôn ngữ](../../hard/1210-minimum-moves-to-reach-target-with-rotations/)

### Bài toán hỏi gì

Một con rắn dài hai ô bắt đầu nằm ngang ở góc trên trái của lưới `n x n` có các ô bị chặn. Mỗi bước nó có thể trượt sang phải, trượt xuống, hoặc xoay 90 độ quanh ô đuôi (từ ngang sang dọc theo chiều kim đồng hồ, từ dọc sang ngang ngược chiều) nếu các ô cần thiết trống. Tìm số bước ít nhất để nó nằm ngang ở góc dưới phải, hoặc -1 nếu không thể.

### Cách nghĩ

- **Đọc ra cấu trúc:** "số bước ít nhất" và mỗi bước có chi phí 1 là dấu hiệu của **BFS**. Câu hỏi duy nhất là: **trạng thái là gì?**
- Vị trí một ô không đủ vì con rắn chiếm hai ô. Nhưng biết ô đuôi `(r, c)` và **hướng** (ngang hay dọc) là biết luôn ô đầu: ngang thì đầu ở `(r, c+1)`, dọc thì đầu ở `(r+1, c)`. Trạng thái `(r, c, hướng)` có tối đa `2n²` giá trị, nhỏ.
- Mỗi bước di chuyển chỉ là một cạnh trong đồ thị trạng thái. Phần khó của bài là liệt kê **chính xác điều kiện** của từng bước:
  - Đang ngang: trượt phải cần ô `(r, c+2)` trống; trượt xuống và xoay sang dọc **cùng cần** hai ô `(r+1, c)` và `(r+1, c+1)` trống.
  - Đang dọc: trượt xuống cần ô `(r+2, c)` trống; trượt phải và xoay sang ngang **cùng cần** hai ô `(r, c+1)` và `(r+1, c+1)` trống.
- Nhận xét "xoay cần đúng các ô mà trượt vuông góc cần" giúp code gọn: một điều kiện mở ra hai bước.
- Không có bước đi lên hay sang trái, nhưng vẫn cần tập `seen` vì hai trạng thái có thể tới cùng một trạng thái theo các đường khác nhau (và xoay qua lại tạo chu trình).

### Kiến thức cần có trước

- BFS trên lưới theo từng tầng để đếm số bước ([1091. Shortest Path in Binary Matrix](#p1091)).
- Mã hóa trạng thái nhiều thành phần thành một khóa (tuple hoặc số nguyên).

### Ý tưởng và sơ đồ

Các bước đi từ một trạng thái, cùng ô phải trống:

```mermaid
flowchart TD
    S{"Hướng hiện tại?"} -- "Ngang: đuôi (r,c), đầu (r,c+1)" --> H1["(r, c+2) trống<br/>→ trượt phải: (r, c+1, ngang)"]
    S -- "Ngang" --> H2["(r+1, c) và (r+1, c+1) trống<br/>→ trượt xuống: (r+1, c, ngang)<br/>→ xoay: (r, c, dọc)"]
    S -- "Dọc: đuôi (r,c), đầu (r+1,c)" --> V1["(r+2, c) trống<br/>→ trượt xuống: (r+1, c, dọc)"]
    S -- "Dọc" --> V2["(r, c+1) và (r+1, c+1) trống<br/>→ trượt phải: (r, c+1, dọc)<br/>→ xoay: (r, c, ngang)"]
```

BFS theo tầng trên lưới 3 x 3 toàn ô trống (đích là `(2, 1, ngang)`):

```mermaid
flowchart LR
    T0["Tầng 0<br/>(0,0,ngang)"] --> T1["Tầng 1<br/>(0,1,ngang)<br/>(1,0,ngang)<br/>(0,0,dọc)"]
    T1 --> T2["Tầng 2<br/>(1,1,ngang), (2,0,ngang)<br/>(0,1,dọc), (1,0,dọc), ..."]
    T2 --> T3(["Tầng 3: gặp (2,1,ngang)<br/>đáp án 3"])
```

### Các bước giải

1. Đưa trạng thái bắt đầu `(0, 0, ngang)` vào hàng đợi và tập `seen`.
2. BFS theo tầng; `moves` là số tầng đã đi.
3. Lấy một trạng thái ra; nếu là `(n-1, n-2, ngang)` thì trả về `moves`.
4. Sinh các trạng thái kế tiếp theo bảng điều kiện ở trên; trạng thái nào chưa gặp thì đánh dấu và đẩy vào hàng đợi.
5. Hàng đợi rỗng mà chưa tới đích: trả về -1.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi trong `2n²` trạng thái được xử lý một lần, mỗi lần O(1).
- **Bộ nhớ:** O(n²) cho tập đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- Khi đối tượng chiếm nhiều ô hoặc có hướng, **mở rộng trạng thái** (thêm hướng, thêm chìa khóa, thêm số lần phá tường...) rồi BFS như bình thường.
- Bài khó thường khó ở **liệt kê luật di chuyển cho đúng**, không phải ở thuật toán. Viết ra một bảng điều kiện trước khi code.
- Đánh dấu `seen` ngay khi đẩy vào hàng đợi, không phải khi lấy ra, để tránh đẩy trùng.
- Kiểm tra biên (`r+2 < n`, `c+2 < n`) trước khi đọc lưới.

### Bài nâng cao gợi ý

- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng thêm số lần phá chướng ngại còn lại.
- [864. Shortest Path to Get All Keys](#p0864): trạng thái gồm vị trí và tập chìa khóa dạng bitmask.
- [773. Sliding Puzzle](#p0773): BFS trên trạng thái là toàn bộ bàn cờ.
- [1091. Shortest Path in Binary Matrix](#p1091): BFS lưới cơ bản với tám hướng, nên làm trước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1254"></a>1254. Number of Closed Islands

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-closed-islands/) · [Lời giải 4 ngôn ngữ](../../medium/1254-number-of-closed-islands/)

### Bài toán hỏi gì

Lưới gồm đất (`0`) và nước (`1`). Một vùng đất liền theo bốn hướng được gọi là **khép kín** nếu không ô nào của nó nằm trên mép lưới, tức là bị nước bao quanh hoàn toàn. Đếm số vùng khép kín.

### Cách nghĩ

- Đây là [200. Number of Islands](#p0200) với một điều kiện thêm: đảo chạm mép không được tính. Chú ý ký hiệu bị đảo ngược: ở đây `0` mới là đất.
- **Cách 1:** loang từng đảo và vừa loang vừa kiểm tra "có ô nào chạm mép không". Làm được, nhưng phải cẩn thận: dù phát hiện chạm mép vẫn phải loang hết đảo, nếu dừng sớm thì phần còn lại sẽ bị đếm thành đảo mới.
- **Câu hỏi then chốt:** đảo nào *chắc chắn không khép kín*? Chính là các đảo chứa ít nhất một ô mép. Vậy hãy **loại chúng trước**: loang từ mọi ô đất trên mép và "đánh chìm" cả đảo thành nước.
- Sau bước đó, mọi vùng đất còn lại đều không chạm mép, nên mỗi vùng là một đảo khép kín. Phần còn lại chỉ là đếm đảo như bài gốc. Tách hai mối quan tâm làm mã đơn giản và khó sai hơn.
- Đây là cùng ý tưởng "loang từ biên" của [130. Surrounded Regions](#p0130).

### Kiến thức cần có trước

- Đếm thành phần liên thông trên lưới bằng loang (flood fill) ([200. Number of Islands](#p0200)).
- Loang từ biên để loại vùng nối ra ngoài ([130. Surrounded Regions](#p0130)).
- DFS bằng ngăn xếp tường minh để tránh tràn đệ quy.

### Ý tưởng và sơ đồ

Hai pha của thuật toán:

```mermaid
flowchart TD
    A["Pha 1: duyệt các ô trên mép"] --> B{"Ô là đất (0)?"}
    B -- "Có" --> C["Loang và đánh chìm cả đảo<br/>(đổi 0 thành 1)"]
    B -- "Không" --> A
    C --> A
    A -- "Hết mép" --> D["Pha 2: duyệt các ô bên trong"]
    D --> E{"Ô là đất?"}
    E -- "Có" --> F["count += 1<br/>loang và đánh chìm đảo này"]
    E -- "Không" --> D
    F --> D
    D -- "Hết lưới" --> R(["Trả về count"])
```

Ví dụ lưới nhỏ (`0` là đất, `1` là nước):

```mermaid
flowchart LR
    G0["Ban đầu<br/>0 1 1 1 0<br/>1 0 1 0 1<br/>1 1 1 1 1"] --> G1["Sau pha 1<br/>hai ô góc trên chạm mép<br/>bị đánh chìm"]
    G1 --> G2["Pha 2<br/>còn (1,1) và (1,3)<br/>mỗi ô là một đảo"]
    G2 --> R(["2 đảo khép kín"])
```

### Các bước giải

1. Viết hàm `sink(r, c)`: dùng ngăn xếp, đổi mọi ô đất liên thông với `(r, c)` thành nước.
2. Với mọi ô trên mép là đất: gọi `sink`.
3. Duyệt các ô bên trong; gặp ô đất thì tăng `count` và gọi `sink`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô bị đánh chìm nhiều nhất một lần.
- **Bộ nhớ:** O(m·n) cho ngăn xếp trong trường hợp xấu nhất; lưới được sửa tại chỗ.

### Sau bài này bạn nên biết

- Mẫu **"loại phần bị loại trước"**: xử lý điều kiện loại trừ (chạm biên) như một pha riêng, phần còn lại trở thành bài quen thuộc.
- Khi loang để đếm, luôn loang **hết** thành phần, đừng dừng giữa chừng.
- Đọc kỹ ký hiệu: bài này `0` là đất, ngược với [200. Number of Islands](#p0200).
- Có thể giải bằng Union-Find với một nút ảo "mép lưới", nhưng loang đơn giản hơn.

### Bài nâng cao gợi ý

- [1020. Number of Enclaves](#p1020): cùng kỹ thuật, nhưng đếm số **ô** không thể ra mép thay vì số đảo.
- [695. Max Area of Island](#p0695): loang để tính diện tích mỗi đảo.
- [1905. Count Sub Islands](#p1905): loang trên một lưới, kiểm tra điều kiện trên lưới kia.
- [827. Making A Large Island](#p0827): gán nhãn đảo rồi thử lấp từng ô nước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1263"></a>1263. Minimum Moves to Move a Box to Their Target Location

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/) · [Lời giải 4 ngôn ngữ](../../hard/1263-minimum-moves-to-move-a-box-to-their-target-location/)

### Bài toán hỏi gì

Trên một lưới có tường, người chơi đi tự do qua các ô trống và có thể **đẩy** chiếc hộp bằng cách bước vào ô của nó (hộp trượt thêm một ô cùng hướng, nếu ô đó trống). Tìm số lần đẩy ít nhất để đưa hộp tới đích, hoặc `-1` nếu không thể. Đây là một màn Sokoban thu nhỏ.

### Cách nghĩ

- **Ý đầu tiên:** BFS trên vị trí hộp, mỗi bước là một lần đẩy. Nhưng một lần đẩy chỉ thực hiện được khi người chơi **đứng được ở phía đối diện** của hộp, và việc đó phụ thuộc vào chỗ người chơi đang đứng: hộp có thể chắn đường. Chỉ vị trí hộp thì **chưa đủ để mô tả trạng thái**.
- **Câu hỏi then chốt:** trạng thái tối thiểu nào quyết định hoàn toàn tương lai? Đó là cặp **(ô của hộp, ô của người chơi)**. Với lưới 20 x 20 có tối đa 400 · 400 = 160.000 cặp, hoàn toàn duyệt được.
- **Chi phí không đều:** người chơi đi bộ thì **không tính**, chỉ đẩy mới tính 1. Đây là bài đường đi ngắn nhất với trọng số cạnh 0 hoặc 1. BFS thường sai (nó đếm cả bước đi), Dijkstra đúng nhưng thừa; công cụ vừa vặn là **0-1 BFS**.
- Cài 0-1 BFS theo **từng tầng**: tầng `d` chứa các trạng thái đạt được với đúng `d` lần đẩy. Trong khi xử lý tầng, bước đi bộ (chi phí 0) được nối vào **chính tầng đó**, còn bước đẩy (chi phí 1) đi vào **tầng sau**. Một trạng thái được chốt ở lần đầu tiên lấy ra, giống Dijkstra.
- Một cách khác hay gặp: BFS trên (hộp, hướng người chơi đứng), mỗi lần kiểm tra người chơi có đi tới phía cần đứng không bằng một BFS phụ. Ý tưởng giống nhau, chỉ khác cách đóng gói trạng thái.

### Kiến thức cần có trước

- BFS trên lưới để tìm đường ngắn nhất không trọng số.
- Mã hoá một cặp ô thành một số: `box · cells + player`.
- Ý tưởng Dijkstra: chốt trạng thái khi lấy ra với chi phí nhỏ nhất; 0-1 BFS là trường hợp đặc biệt khi trọng số chỉ là 0 hoặc 1.

### Ý tưởng và sơ đồ

Từ một trạng thái (hộp B, người P), xét bốn hướng:

```mermaid
flowchart TD
    S["Lấy trạng thái (B, P) ở tầng d"] --> V{"Đã chốt rồi?"}
    V -- "Có" --> S
    V -- "Không" --> T{"B là đích?"}
    T -- "Có" --> R(["Trả về d"])
    T -- "Không" --> D["Với mỗi hướng: Q = ô kế bên P"]
    D --> W{"Q trống và Q khác B?"}
    W -- "Có" --> Z["Đi bộ, chi phí 0:<br/>nối (B, Q) vào tầng d"]
    W -- "Không, Q là B" --> PU{"Ô sau hộp trống?"}
    PU -- "Có" --> O["Đẩy, chi phí 1:<br/>nối (ô sau hộp, B) vào tầng d+1"]
    PU -- "Không" --> D
```

Các tầng nối tiếp nhau; mỗi tầng tự "loang" bằng các bước đi bộ trước khi sinh ra tầng sau:

```mermaid
flowchart LR
    L0["Tầng 0<br/>vị trí đầu + mọi chỗ<br/>người đi tới được"] -- "đẩy" --> L1["Tầng 1<br/>sau 1 lần đẩy<br/>+ đi bộ tiếp"]
    L1 -- "đẩy" --> L2["Tầng 2"]
    L2 -- "..." --> LK["Tầng có hộp ở đích<br/>đáp án = số tầng"]
```

Tại sao đúng: mọi trạng thái trong tầng `d` đều có chi phí `d`, và tầng `d` được xử lý xong hẳn trước tầng `d + 1`. Vì vậy lần đầu ta lấy ra một trạng thái chính là với số lần đẩy nhỏ nhất.

### Các bước giải

1. Tìm ô người chơi `S`, hộp `B`, đích `T`; `cells = m · n`.
2. Tạo mảng `seen` kích thước `cells²`, tầng hiện tại `[B · cells + S]`, `pushes = 0`.
3. Khi tầng còn phần tử: lấy lần lượt (mảng có thể dài thêm trong lúc duyệt); bỏ qua nếu đã chốt, ngược lại chốt nó.
4. Nếu hộp ở `T`, trả về `pushes`.
5. Với mỗi hướng: ô trống không phải hộp thì nối vào tầng hiện tại; nếu là hộp và ô sau hộp trống thì nối trạng thái mới vào tầng sau.
6. Hết tầng: chuyển sang tầng sau, `pushes += 1`. Hết mọi tầng: trả về `-1`.

### Độ phức tạp

- **Thời gian:** O((m·n)²), mỗi cặp (hộp, người) được chốt một lần với 4 hướng.
- **Bộ nhớ:** O((m·n)²) cho `seen` và các tầng.

### Sau bài này bạn nên biết

- **Chọn trạng thái là bước khó nhất của BFS:** nếu kết quả của một bước phụ thuộc vào thứ gì đó, thứ đó phải nằm trong trạng thái.
- Trọng số chỉ có 0 và 1 thì dùng **0-1 BFS** (deque hoặc theo tầng), O(V + E), thay cho Dijkstra.
- Trong 0-1 BFS, một trạng thái có thể được nối vào nhiều lần; hãy chốt khi **lấy ra**, không chốt khi nối vào.
- Mã hoá cặp toạ độ thành một số nguyên giúp mảng `seen` gọn và nhanh hơn tập các bộ.

### Bài nâng cao gợi ý

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368): bài 0-1 BFS kinh điển trên lưới.
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): 0-1 BFS, phá chướng ngại tốn 1, đi qua ô trống tốn 0.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (ô, số lần phá còn lại).
- [864. Shortest Path to Get All Keys](#p0864): BFS với trạng thái (ô, tập chìa khoá dạng bitmask).

### Bài liên quan (cùng tag)

- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [675. Cut Off Trees for Golf Event](#p0675) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1631. Path With Minimum Effort](#p1631) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [2146. K Highest Ranked Items Within a Price Range](#p2146) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)

---

## <a id="p1267"></a>1267. Count Servers that Communicate

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-servers-that-communicate/) · [Lời giải 4 ngôn ngữ](../../medium/1267-count-servers-that-communicate/)

### Bài toán hỏi gì

Một lưới 0/1, ô có giá trị 1 là một máy chủ. Hai máy chủ liên lạc được nếu chúng nằm cùng hàng hoặc cùng cột. Đếm số máy chủ liên lạc được với ít nhất một máy chủ khác.

### Cách nghĩ

- **Ngây thơ:** với mỗi máy chủ, quét cả hàng và cả cột của nó để tìm máy chủ khác. Mỗi lần quét O(m + n), tổng O(m·n·(m + n)).
- **Cám dỗ sai hướng:** nhãn của bài có DFS, BFS, Union-Find, nên dễ nghĩ phải tìm thành phần liên thông. Nhưng câu hỏi chỉ là "máy chủ này có **cô lập** không?", không hỏi nhóm lớn bao nhiêu.
- **Quan sát then chốt:** một máy chủ ở `(i, j)` cô lập khi và chỉ khi nó là máy chủ **duy nhất** trong hàng `i` **và** duy nhất trong cột `j`. Điều kiện này chỉ phụ thuộc vào **số lượng** máy chủ trên hàng và trên cột.
- Vậy đếm trước số máy chủ trên mỗi hàng, mỗi cột (một lượt), rồi lượt thứ hai trả lời câu hỏi cho từng ô trong O(1). Đây là mẫu **tiền xử lý đếm theo hàng/cột**.

### Kiến thức cần có trước

- Duyệt mảng hai chiều.
- Mảng đếm (counting) thay cho bảng băm khi khóa là chỉ số nhỏ.
- Phép "hoặc" logic: chỉ cần một trong hai điều kiện đúng.

### Ý tưởng và sơ đồ

Lưới ví dụ (`S` là máy chủ):

```
S S . .     hàng 0: 2
. . S .     hàng 1: 1
. . S .     hàng 2: 1
. . . S     hàng 3: 1
cột: 1 1 2 1
```

- `(0,0)`, `(0,1)`: hàng 0 có 2 máy, liên lạc được.
- `(1,2)`, `(2,2)`: cột 2 có 2 máy, liên lạc được.
- `(3,3)`: hàng 3 chỉ 1, cột 3 chỉ 1, cô lập.
- Đáp án: 4.

```mermaid
flowchart TD
    A["Lượt 1: đếm rows[i], cols[j]"] --> B["Lượt 2: xét từng máy chủ (i, j)"]
    B --> Q{"rows[i] > 1<br/>hoặc cols[j] > 1?"}
    Q -- "Có" --> C["count += 1"]
    Q -- "Không" --> D["Cô lập, bỏ qua"]
    C --> B
    D --> B
    B -- "hết ô" --> R(["Trả về count"])
```

So sánh hai cách:

```mermaid
flowchart LR
    N["Quét hàng và cột<br/>cho từng máy chủ"] --> NC["O(m·n·(m+n))"]
    P["Đếm trước theo<br/>hàng và cột"] --> PC["O(m·n)"]
```

### Các bước giải

1. Tạo `rows` dài `m`, `cols` dài `n`, toàn 0.
2. Lượt 1: mỗi ô bằng 1 thì tăng `rows[i]` và `cols[j]`.
3. Lượt 2: mỗi ô bằng 1 mà `rows[i] > 1` hoặc `cols[j] > 1` thì tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(m·n), hai lượt duyệt lưới.
- **Bộ nhớ:** O(m + n) cho hai mảng đếm.

### Sau bài này bạn nên biết

- Đọc kỹ câu hỏi trước khi chọn kỹ thuật: "có cô lập không" là câu hỏi **cục bộ**, không cần đồ thị hay liên thông.
- Mẫu **đếm theo hàng/cột** rồi tra O(1) xuất hiện rất nhiều trong bài ma trận (đặt số 0 cho cả hàng/cột, ô "đặc biệt" duy nhất trong hàng và cột...).
- Bẫy: không được tính một máy chủ là "liên lạc được" chỉ vì có máy khác **ở đâu đó**; phải cùng hàng hoặc cùng cột.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): đánh dấu theo hàng/cột rồi đặt 0, cùng ý tưởng tiền xử lý hàng và cột.
- [947. Most Stones Removed with Same Row or Column](#p0947): cùng quan hệ "chung hàng hoặc chung cột", nhưng ở đó thật sự cần Union-Find để đếm thành phần.
- [2482. Difference Between Ones and Zeros in Row and Column](12-ma-tran-khoang-mo-phong.md#p2482): đếm theo hàng/cột rồi tính từng ô trong O(1).

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1284"></a>1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix

**Độ khó:** Khó · **Tag:** Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/) · [Lời giải 4 ngôn ngữ](../../hard/1284-minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/)

### Bài toán hỏi gì

Có một lưới 0/1 rất nhỏ (tối đa 3 × 3). Mỗi bước chọn một ô; ô đó và các ô kề cạnh trên, dưới, trái, phải của nó đều bị đảo bit. Tìm số bước ít nhất để cả lưới thành toàn 0, hoặc trả về -1 nếu không thể.

### Cách nghĩ

- **Phản xạ đầu tiên** có thể là tìm một quy tắc tham lam ("đảo ô nào có nhiều số 1 quanh nó"). Không có quy tắc tham lam đúng ở đây: một bước đảo có thể vừa sửa vừa làm hỏng nhiều ô.
- **Nhìn vào ràng buộc:** lưới chỉ có tối đa 9 ô. Toàn bộ lưới có thể viết thành **một số nguyên 9 bit**, nên chỉ có tối đa 2⁹ = 512 trạng thái. Khi số trạng thái nhỏ như vậy, câu hỏi đúng là: "đây có phải bài **đường đi ngắn nhất trên đồ thị trạng thái** không?"
- Đúng vậy: mỗi trạng thái là một đỉnh, mỗi phép đảo là một cạnh, mọi cạnh có cùng chi phí 1. Số bước ít nhất từ trạng thái đầu tới trạng thái 0 chính là khoảng cách ngắn nhất, và **BFS** cho đúng khoảng cách đó trên đồ thị không trọng số.
- **Mã hóa phép đảo bằng XOR:** ô `(r, c)` ứng với bit `r·n + c`. Chọn ô `(r, c)` tương đương với `state ^ mask[r][c]`, trong đó `mask` bật bit của ô đó và các ô kề nằm trong lưới. Các mask này tính sẵn một lần.
- **Nhận xét phụ (không bắt buộc cho lời giải):** XOR giao hoán và `a ^ a = 0`, nên thứ tự các bước không quan trọng và đảo cùng một ô hai lần là vô ích. Do đó đáp án luôn ≤ m·n, và nếu BFS duyệt hết các trạng thái đến được mà không gặp 0 thì trả về -1.

### Kiến thức cần có trước

- BFS cho đường đi ngắn nhất trên đồ thị không trọng số: [127. Word Ladder](#p0127).
- Thao tác bit: dịch trái `1 << k`, OR để bật bit, XOR để đảo bit.
- Biểu diễn một ma trận nhỏ thành một số nguyên (bitmask).

### Ý tưởng và sơ đồ

Mã hóa lưới 2 × 2 `[[0, 0], [0, 1]]`: bit 0 là ô (0,0), bit 1 là (0,1), bit 2 là (1,0), bit 3 là (1,1). Trạng thái đầu là `1000` (nhị phân). Mask của mỗi ô: (0,0) → `0111`, (0,1) → `1011`, (1,0) → `1101`, (1,1) → `1110`.

BFS mở rộng **mọi** lựa chọn theo từng tầng, không đoán:

```mermaid
flowchart TD
    L0["Tầng 0: {1000}"] --> L1["Tầng 1: {1111, 0011, 0101, 0110}"]
    L1 --> L2["Tầng 2: các trạng thái mới<br/>sinh ra từ tầng 1"]
    L2 --> L3["Tầng 3: gặp 0000"]
    L3 --> R(["Trả về 3"])
```

Một đường đi ngắn nhất ứng với kết quả đó:

```mermaid
flowchart LR
    S["1000<br/>(bước 0)"] -- "đảo (0,1)<br/>XOR 1011" --> A["0011<br/>(bước 1)"]
    A -- "đảo (1,0)<br/>XOR 1101" --> B["1110<br/>(bước 2)"]
    B -- "đảo (1,1)<br/>XOR 1110" --> Z(["0000<br/>(bước 3)"])
```

Vì BFS đi theo tầng, lần đầu tiên lấy ra trạng thái 0 thì số tầng chính là số bước ít nhất. Không có cách nào xong trong 1 hay 2 bước, vì tầng 1 và tầng 2 không chứa `0000`.

Tổng quát, vòng lặp BFS:

```mermaid
flowchart TD
    P["Lấy state đầu hàng đợi"] --> Q{"state == 0?"}
    Q -- "Có" --> OK(["Trả về dist[state]"])
    Q -- "Không" --> F["Với mỗi mask:<br/>next = state ^ mask"]
    F --> V{"next đã thăm?"}
    V -- "Chưa" --> PUSH["dist[next] = dist[state] + 1<br/>đưa vào hàng đợi"] --> P
    V -- "Rồi" --> P
```

### Các bước giải

1. Mã hóa lưới thành `start`: bật bit `r·n + c` khi ô bằng 1.
2. Tính sẵn `mask` cho từng ô (chính nó và các ô kề trong lưới).
3. BFS từ `start` với bảng `dist` (kích thước 2^(m·n), khởi tạo -1).
4. Lấy trạng thái ra; nếu bằng 0, trả về khoảng cách của nó.
5. Với mỗi mask, tính `state ^ mask`; nếu chưa thăm, ghi khoảng cách và đưa vào hàng đợi.
6. Hàng đợi rỗng mà chưa gặp 0: trả về -1.

### Độ phức tạp

- **Thời gian:** O(2^(mn) · mn): mỗi trạng thái được lấy ra một lần và thử mn phép đảo; tối đa 512 · 9 phép.
- **Bộ nhớ:** O(2^(mn)) cho bảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Khi ràng buộc rất nhỏ (≤ 20 ô hoặc phần tử), hãy nghĩ tới **bitmask** để biến cả cấu hình thành một số.
- "Số bước ít nhất để biến trạng thái A thành B, mỗi bước chi phí như nhau" là **BFS trên đồ thị trạng thái**; đồ thị không cần dựng sẵn, các cạnh sinh ra khi duyệt.
- Phép "đảo" trên bit là **XOR**; XOR giao hoán và tự triệt tiêu, nên nhiều bài kiểu "bật tắt đèn" chỉ cần chọn tập con các ô, không cần quan tâm thứ tự.
- Bài gốc "Lights Out" với lưới lớn được giải bằng hệ phương trình tuyến tính trên GF(2); BFS chỉ hợp lý vì lưới nhỏ.

### Bài nâng cao gợi ý

- [773. Sliding Puzzle](#p0773): BFS trên trạng thái của một bảng 2 × 3, mã hóa bằng chuỗi.
- [752. Open the Lock](#p0752): BFS trên các trạng thái của khóa số, có trạng thái cấm.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (vị trí, số lần phá tường còn lại).
- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên cặp (đỉnh, bitmask các đỉnh đã thăm).

### Bài liên quan (cùng tag)

- [3568. Minimum Moves to Clean the Classroom](#p3568) (Array, Bit Manipulation, Breadth-First Search, Hash Table, Matrix)
- [864. Shortest Path to Get All Keys](#p0864) (Array, Bit Manipulation, Breadth-First Search, Matrix)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Hash Table, Matrix)
- [2732. Find a Good Subset of the Matrix](05-toan-va-bit.md#p2732) (Array, Bit Manipulation, Hash Table, Matrix)
- [3552. Grid Teleportation Traversal](#p3552) (Array, Breadth-First Search, Hash Table, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)

---

## <a id="p1293"></a>1293. Shortest Path in a Grid with Obstacles Elimination

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/) · [Lời giải 4 ngôn ngữ](../../hard/1293-shortest-path-in-a-grid-with-obstacles-elimination/)

### Bài toán hỏi gì

Trên lưới gồm ô trống (0) và tường (1), đi từ góc trên trái tới góc dưới phải theo 4 hướng, được phép đi xuyên qua tối đa `k` bức tường. Tìm số bước ít nhất, hoặc -1 nếu không thể.

### Cách nghĩ

- Mỗi bước có chi phí 1, nên đường ngắn nhất là việc của **BFS**. Nhưng BFS thông thường đánh dấu "đã thăm" theo ô, và ở đây điều đó sai: tới một ô khi đã phá 3 tường khác hẳn tới cùng ô đó khi mới phá 1 tường. Lần tới sau có thể dài hơn nhưng còn nhiều "quyền phá tường" hơn, và chính quyền đó có thể mở ra đường tắt về sau.
- **Câu hỏi mở khóa:** trạng thái thật sự là gì? Là `(hàng, cột, số lần phá còn lại)`. BFS trên đồ thị trạng thái này cho đáp án đúng, với tối đa `m·n·(k+1)` trạng thái.
- **Cắt tỉa bằng quan hệ trội (dominance):** BFS duyệt theo khoảng cách tăng dần, nên mọi lần tới một ô sau này đều không ngắn hơn. Lần tới đó chỉ có ích nếu còn **nhiều quyền phá hơn hẳn** mọi lần trước. Vì vậy với mỗi ô chỉ cần nhớ `best[r][c]` = số lần phá còn lại lớn nhất từng đạt, và bỏ qua trạng thái không vượt được.
- **Đường tắt:** đường đơn điệu (chỉ xuống và sang phải) dài `m + n - 2` bước và đi qua tối đa `m + n - 3` ô giữa. Nếu `k ≥ m + n - 2` thì trả về ngay `m + n - 2`. Điều này cũng giới hạn `k` hữu ích, giữ số trạng thái nhỏ.

### Kiến thức cần có trước

- BFS trên lưới, xử lý theo tầng để đếm số bước, như [1091. Shortest Path in Binary Matrix](#p1091).
- Ý tưởng **mở rộng trạng thái**: khi một ô "chưa đủ" mô tả tình huống, thêm thông tin còn thiếu vào trạng thái.

### Ý tưởng và sơ đồ

Đồ thị trạng thái: mỗi nút là một ô kèm số lần phá còn lại. Bước vào ô trống giữ nguyên, bước vào tường giảm 1:

```mermaid
flowchart LR
    A["(r, c, còn 2)"] -- "ô kế là 0" --> B["(r', c', còn 2)"]
    A -- "ô kế là 1" --> C["(r', c', còn 1)"]
    C -- "ô kế là 1" --> D["(r'', c'', còn 0)"]
    D -- "ô kế là 1" --> X["không hợp lệ: còn -1"]
```

Quyết định khi xét một láng giềng:

```mermaid
flowchart TD
    P["Lấy (r, c, left) khỏi hàng đợi"] --> G{"Là góc đích?"}
    G -- "Có" --> R(["Trả về số tầng hiện tại"])
    G -- "Không" --> NB["Với mỗi láng giềng (nr, nc)"]
    NB --> L["nleft = left - grid[nr][nc]"]
    L --> Q{"nleft > best[nr][nc]?"}
    Q -- "Có" --> PUSH["best[nr][nc] = nleft<br/>đưa vào tầng sau"]
    Q -- "Không" --> DROP["Bỏ: đã có lần tới sớm hơn<br/>với ít nhất chừng ấy quyền phá"]
```

Vì `best` khởi tạo là -1, điều kiện `nleft > best` cũng tự loại trường hợp `nleft < 0`.

Ví dụ lưới 5 x 3 với `k = 1` (hàng 2 là `1 1 0`, hàng 4 là `0 1 1`): không phá tường phải đi vòng, còn phá đúng một tường ở hàng 4 cho đường dài 6 bước, cũng là đường đơn điệu ngắn nhất.

### Các bước giải

1. Nếu `k ≥ m + n - 2`, trả về `m + n - 2`.
2. Khởi tạo `best` toàn -1, `best[0][0] = k`, hàng đợi chứa `(0, 0, k)`, `steps = 0`.
3. Xử lý từng tầng: lấy trạng thái; nếu là đích thì trả về `steps`.
4. Với mỗi láng giềng trong lưới, tính `nleft`; nếu `nleft > best` thì cập nhật và đưa vào hàng đợi.
5. Hết một tầng thì `steps += 1`. Hàng đợi rỗng mà chưa tới đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(m·n·k): mỗi ô được đưa vào hàng đợi tối đa `k + 1` lần, mỗi lần với `nleft` lớn hơn hẳn lần trước.
- **Bộ nhớ:** O(m·n·k) cho hàng đợi trong trường hợp xấu nhất, O(m·n) cho `best`.

### Sau bài này bạn nên biết

- **BFS trên trạng thái mở rộng**: (vị trí, tài nguyên còn lại), (vị trí, tập chìa khóa), (vị trí, hướng)... Hỏi "hai lần tới cùng ô có thực sự tương đương không?" để biết cần thêm gì vào trạng thái.
- **Cắt tỉa theo quan hệ trội**: khi một trạng thái tốt hơn hoặc bằng ở mọi mặt (sớm hơn và còn nhiều tài nguyên hơn), các trạng thái thua kém có thể bỏ.
- Đừng dùng mảng `visited[r][c]` đơn giản: một lần tới sớm với ít quyền phá sẽ chặn mất lần tới muộn hơn nhưng giàu quyền phá.
- Nếu chi phí bước không đồng đều (ví dụ phá tường tốn thêm), cần Dijkstra hoặc 0-1 BFS thay vì BFS thường.

### Bài nâng cao gợi ý

- [864. Shortest Path to Get All Keys](#p0864): trạng thái là (ô, tập chìa khóa dạng bitmask), cùng tư duy mở rộng trạng thái.
- [787. Cheapest Flights Within K Stops](#p0787): đường rẻ nhất với giới hạn số chặng, tài nguyên "số lần dừng" giống "số lần phá".
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): tối thiểu số tường phải phá (không giới hạn), giải bằng 0-1 BFS.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1298"></a>1298. Maximum Candies You Can Get from Boxes

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/) · [Lời giải 4 ngôn ngữ](../../hard/1298-maximum-candies-you-can-get-from-boxes/)

### Bài toán hỏi gì

Có một số hộp, mỗi hộp đang mở hoặc bị khóa; bên trong mỗi hộp có kẹo, chìa khóa của một số hộp khác và có thể chứa thêm các hộp khác. Bắt đầu với vài hộp trong tay, hãy mở được càng nhiều càng tốt và trả về tổng số kẹo thu được.

### Cách nghĩ

- Thoạt nhìn có vẻ phải chọn **thứ tự mở** khôn ngoan. Nhưng mở một hộp chỉ **thêm** thứ vào tay (kẹo, chìa, hộp), không bao giờ lấy mất gì. Vậy không có lựa chọn nào "tệ": cứ mở mọi hộp mở được, thứ tự không ảnh hưởng tổng kẹo. Bài thực chất là tìm **tập mọi hộp có thể mở**, tức là bài lan truyền / duyệt đồ thị.
- **Câu hỏi mở khóa:** khi nào một hộp mở được? Khi hai điều kiện **độc lập** cùng đúng:
  1. ta **đang giữ** hộp đó, và
  2. hộp đó **mở được** (mở sẵn từ đầu, hoặc ta đã có chìa).
- Hai điều kiện có thể trở thành đúng theo **bất kỳ thứ tự nào**: tìm thấy hộp trước rồi chìa sau, hoặc có chìa trước rồi mới thấy hộp. Lỗi phổ biến là chỉ kiểm tra một chiều, ví dụ chỉ thử mở khi tìm thấy hộp, và bỏ quên hộp đang nằm trong tay chờ chìa.
- Cách chữa gọn: viết một hàm `tryOpen(b)` kiểm tra cả hai điều kiện, và gọi nó **mỗi khi một trong hai điều kiện vừa thay đổi**. Hàng đợi BFS chứa các hộp sẵn sàng mở; cờ `opened` đảm bảo mỗi hộp chỉ mở một lần.

### Kiến thức cần có trước

- BFS với hàng đợi và cờ đã thăm.
- Bài lan truyền "chìa khóa mở phòng" đơn giản hơn: [841. Keys and Rooms](#p0841).

### Ý tưởng và sơ đồ

Hai sự kiện đều dẫn tới cùng một phép kiểm tra:

```mermaid
flowchart TD
    K["Tìm thấy chìa của hộp b<br/>canOpen[b] = true"] --> T{"hasBox[b] và canOpen[b]<br/>và chưa mở?"}
    H["Tìm thấy hộp b<br/>hasBox[b] = true"] --> T
    T -- "Có" --> Q["Đánh dấu opened, đưa vào hàng đợi"]
    T -- "Không" --> W["Chờ điều kiện còn lại"]
```

Ví dụ 4 hộp: hộp 0 mở sẵn (7 kẹo) chứa hộp 1 và 2; hộp 2 mở sẵn (4 kẹo) chứa chìa của hộp 1; hộp 1 (5 kẹo) chứa hộp 3, hộp 3 khóa và không có chìa:

```mermaid
flowchart LR
    B0["Mở hộp 0: +7<br/>giữ hộp 1, 2"] --> B2["Hộp 2 mở sẵn: +4<br/>có chìa hộp 1"]
    B2 --> B1["Hộp 1 đã giữ, nay có chìa: +5<br/>giữ hộp 3"]
    B1 --> B3["Hộp 3 khóa, không chìa<br/>không mở được"]
    B3 --> R(["Tổng 16"])
```

Hộp 1 là trường hợp "có hộp trước, chìa sau": nếu chỉ kiểm tra khi tìm thấy hộp thì sẽ bỏ sót 5 kẹo.

### Các bước giải

1. Ba mảng cờ cho mỗi hộp: `hasBox`, `canOpen` (khởi tạo bằng `status == 1`), `opened`.
2. `tryOpen(b)`: nếu `hasBox[b]` và `canOpen[b]` và chưa `opened[b]` thì đánh dấu và đưa `b` vào hàng đợi.
3. Với mỗi hộp ban đầu: đặt `hasBox = true`, gọi `tryOpen`.
4. Lấy hộp ra khỏi hàng đợi, cộng kẹo; với mỗi chìa `k`: `canOpen[k] = true`, `tryOpen(k)`; với mỗi hộp con: `hasBox = true`, `tryOpen`.
5. Hàng đợi rỗng thì trả về tổng kẹo.

### Độ phức tạp

- **Thời gian:** O(n + tổng số chìa + tổng số hộp con): mỗi hộp mở một lần, mỗi danh sách đọc một lần.
- **Bộ nhớ:** O(n) cho các cờ và hàng đợi.

### Sau bài này bạn nên biết

- Khi một hành động **chỉ thêm tài nguyên**, thứ tự thường không quan trọng: bài tối ưu biến thành bài "tìm tập đạt được" bằng duyệt đồ thị.
- Mẫu **"hai điều kiện, kiểm tra ở cả hai nơi"**: mỗi khi một điều kiện thay đổi, kiểm tra lại toàn bộ điều kiện mở. Gói vào một hàm để không quên chiều nào.
- Cờ `opened` (hay `visited`) phải đặt **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh đưa một hộp vào nhiều lần.
- Hộp có thể nằm trong tay mà không bao giờ mở được; đáp án chỉ tính kẹo của hộp đã mở.

### Bài nâng cao gợi ý

- [841. Keys and Rooms](#p0841): phiên bản đơn giản, chỉ có chìa, không có hộp lồng nhau.
- [207. Course Schedule](#p0207): một nút "mở" khi mọi điều kiện tiên quyết đã thỏa, lan truyền bằng BFS (thuật toán Kahn).
- [864. Shortest Path to Get All Keys](#p0864): chìa và cửa trên lưới, nhưng hỏi đường ngắn nhất nên thứ tự lại quan trọng.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Graph Theory)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Graph Theory)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Graph Theory)
- [1311. Get Watched Videos by Your Friends](#p1311) (Array, Breadth-First Search, Graph Theory)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Graph Theory)

---

## <a id="p1306"></a>1306. Jump Game III

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-iii/) · [Lời giải 4 ngôn ngữ](../../medium/1306-jump-game-iii/)

### Bài toán hỏi gì

Cho một mảng số không âm và vị trí xuất phát `start`. Đứng ở chỉ số `i`, ta được nhảy tới `i + arr[i]` hoặc `i - arr[i]` (miễn là vẫn nằm trong mảng). Hỏi có thể nhảy tới một chỉ số mang giá trị 0 hay không.

### Cách nghĩ

- **Ngây thơ:** thử đệ quy mọi chuỗi bước nhảy. Vì nhảy được cả hai chiều, ta dễ quay lại chỗ cũ (ví dụ nhảy phải 2 rồi nhảy trái 2), nên đệ quy không đánh dấu có thể **lặp vô hạn**.
- **Đổi góc nhìn:** mỗi chỉ số là một **đỉnh**, mỗi bước nhảy hợp lệ là một **cạnh có hướng**; mỗi đỉnh có tối đa hai cạnh ra. Câu hỏi trở thành: *từ đỉnh `start`, có tới được đỉnh nào có giá trị 0 không?* Đó là bài toán **tính liên thông/khả năng tới được** trên đồ thị, trả lời bằng BFS hoặc DFS.
- **Mảng đã thăm** giải quyết cả hai vấn đề: không lặp vô hạn và mỗi đỉnh chỉ xử lý một lần, nên tổng chi phí O(n).
- Khác với [55. Jump Game](11-tham-lam.md#p0055), ở đây được nhảy **lùi** và bước nhảy là **cố định** (không phải "tối đa"), nên mẹo tham lam "vươn xa nhất" không còn dùng được; phải duyệt đồ thị thật sự.

### Kiến thức cần có trước

- BFS/DFS trên đồ thị với mảng đánh dấu đã thăm.
- Mô hình hóa mảng thành đồ thị ngầm (không cần dựng danh sách kề, cạnh được tính khi cần).
- Bài gốc [55. Jump Game](11-tham-lam.md#p0055) và [45. Jump Game II](11-tham-lam.md#p0045) để thấy sự khác biệt giữa "nhảy tối đa" và "nhảy đúng".

### Ý tưởng và sơ đồ

Với `arr = [4, 2, 3, 0, 3, 1, 2]`, `start = 5`, đồ thị ngầm (chỉ vẽ các cạnh hợp lệ) là:

```mermaid
flowchart LR
    I5["i=5, giá trị 1"] --> I4["i=4, giá trị 3"]
    I5 --> I6["i=6, giá trị 2"]
    I4 --> I1["i=1, giá trị 2"]
    I6 --> I4
    I1 --> I3["i=3, giá trị 0"]
    I0["i=0, giá trị 4"] --> I4
    I2["i=2, giá trị 3"] --> I5
```

BFS từ 5: tầng 1 gồm `{4, 6}`, tầng 2 gồm `{1}` (6 dẫn về 4 đã thăm), tầng 3 gồm `{3}` có giá trị 0, trả về `true`.

Vòng lặp xử lý một chỉ số:

```mermaid
flowchart TD
    P["Lấy i khỏi hàng đợi"] --> Z{"arr[i] == 0?"}
    Z -- "Có" --> T(["Trả về true"])
    Z -- "Không" --> J["Xét j = i + arr[i] và j = i - arr[i]"]
    J --> V{"0 ≤ j < n và chưa thăm?"}
    V -- "Có" --> A["Đánh dấu j, đưa vào hàng đợi"]
    V -- "Không" --> SK["Bỏ qua"]
    A --> Q{"Hàng đợi còn phần tử?"}
    SK --> Q
    Q -- "Còn" --> P
    Q -- "Hết" --> F(["Trả về false"])
```

Ví dụ `arr = [3, 0, 2, 1, 2]`, `start = 2`: từ 2 tới 0 và 4; từ 0 chỉ tới 3; từ 4 tới 2 (đã thăm); từ 3 tới 2 và 4 (đã thăm). Chỉ số 1 (giá trị 0) không bao giờ được chạm tới, nên đáp án là `false`.

### Các bước giải

1. Tạo mảng `seen` toàn `false`, đánh dấu `start`, đưa `start` vào hàng đợi.
2. Lấy lần lượt `i` khỏi hàng đợi; nếu `arr[i] == 0` thì trả về `true`.
3. Với hai đích `i + arr[i]` và `i - arr[i]`: nếu nằm trong mảng và chưa thăm thì đánh dấu và đưa vào hàng đợi.
4. Hàng đợi rỗng mà chưa gặp 0: trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào hàng đợi tối đa một lần và có tối đa hai cạnh ra.
- **Bộ nhớ:** O(n) cho `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Nhiều bài "trên mảng" thực chất là **đồ thị ngầm**: chỉ số là đỉnh, quy tắc di chuyển là cạnh. Nhận ra điều này là mở được cả kho kỹ thuật đồ thị.
- Đánh dấu đã thăm **ngay khi đưa vào hàng đợi** (không phải khi lấy ra) để tránh một đỉnh bị đưa vào nhiều lần.
- Chỉ cần biết "có tới được không" thì BFS và DFS như nhau; muốn **số bước ít nhất** thì phải dùng BFS.
- Mẹo tiết kiệm bộ nhớ: có thể đánh dấu đã thăm bằng cách đổi dấu `arr[i]` thành âm, nhưng như vậy làm hỏng dữ liệu đầu vào.

### Bài nâng cao gợi ý

- [1345. Jump Game IV](#p1345): thêm cạnh nối các chỉ số cùng giá trị, cần BFS và mẹo xóa nhóm sau khi dùng để giữ O(n).
- [1340. Jump Game V](10-quy-hoach-dong.md#p1340): nhảy có điều kiện chiều cao, chuyển thành DP trên DAG.
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871): nhảy trong một khoảng, cần BFS kết hợp cửa sổ trượt hoặc tổng tiền tố.
- [45. Jump Game II](11-tham-lam.md#p0045): số bước nhảy ít nhất, ý tưởng BFS theo tầng trên mảng.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search)

---

## <a id="p1311"></a>1311. Get Watched Videos by Your Friends

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Breadth-First Search, Graph Theory, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/get-watched-videos-by-your-friends/) · [Lời giải 4 ngôn ngữ](../../medium/1311-get-watched-videos-by-your-friends/)

### Bài toán hỏi gì

Có `n` người, quan hệ bạn bè là đồ thị vô hướng, và mỗi người có danh sách video đã xem. Từ một người cho trước, lấy những người có **khoảng cách ngắn nhất đúng bằng** `level`, đếm số lần mỗi video xuất hiện trong danh sách của họ, rồi trả về các video theo số lần tăng dần, hòa thì theo thứ tự chữ cái.

### Cách nghĩ

- Bài này có hai phần độc lập: **tìm đúng nhóm người**, rồi **đếm và sắp xếp**. Phần thứ hai là kỹ thuật quen thuộc (bảng băm đếm tần suất + sắp xếp theo khóa ghép). Cái bẫy nằm ở phần thứ nhất.
- **Bẫy:** "bạn ở cấp k" nghĩa là khoảng cách **ngắn nhất** bằng k. Nếu chỉ đi đúng k bước theo mọi cạnh (kiểu DFS độ sâu k), ta sẽ lấy nhầm những người thật ra gần hơn (ví dụ đi `0 → 1 → 0` thì chính mình nằm ở "bước 2"), hoặc lấy một người nhiều lần.
- **Công cụ đúng:** BFS tự nhiên cho ra **khoảng cách ngắn nhất** trên đồ thị không trọng số, và nếu xử lý **trọn từng tầng** mỗi vòng thì sau đúng `level` vòng, tầng hiện tại là những người cần tìm. Mảng `seen` đảm bảo mỗi người chỉ thuộc về tầng nhỏ nhất của mình.
- Sau đó: đếm tần suất bằng bảng băm và sắp xếp theo cặp `(số lần, tên)`. Chú ý so sánh tên theo **mã ký tự** (ordinal), không theo locale, để thống nhất giữa các ngôn ngữ.

### Kiến thức cần có trước

- BFS theo tầng trên đồ thị không trọng số, như [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102) trên cây hoặc [127. Word Ladder](#p0127) trên đồ thị.
- Bảng băm đếm tần suất.
- Sắp xếp với khóa ghép nhiều tiêu chí, như [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692).

### Ý tưởng và sơ đồ

Ví dụ: `friends = [[1, 2], [0, 3], [0, 3], [1, 2]]`, `id = 0`. Đồ thị là một hình vuông `0 - 1 - 3 - 2 - 0`:

```mermaid
flowchart LR
    P0["Người 0<br/>(A, B)"] --- P1["Người 1<br/>(C)"]
    P0 --- P2["Người 2<br/>(B, C)"]
    P1 --- P3["Người 3<br/>(D)"]
    P2 --- P3
```

Các tầng BFS từ người 0:

```mermaid
flowchart TD
    L0["Tầng 0: {0}"] --> L1["Tầng 1: {1, 2}<br/>video: C, B, C"]
    L1 --> L2["Tầng 2: {3}<br/>(0 đã thăm, không quay lại)<br/>video: D"]
    L1 --> R1(["level = 1: B xuất hiện 1, C xuất hiện 2<br/>kết quả [B, C]"])
    L2 --> R2(["level = 2: kết quả [D]"])
```

Người 3 tới được qua cả người 1 lẫn người 2, nhưng nhờ `seen` nên chỉ được thêm vào tầng 2 một lần, và video `D` chỉ được đếm một lần.

### Các bước giải

1. `seen = {id}`, `frontier = [id]`.
2. Lặp `level` lần: dựng `next` gồm mọi bạn chưa thăm của các người trong `frontier`, đánh dấu họ đã thăm; gán `frontier = next`.
3. Đếm số lần xuất hiện của mỗi video trong danh sách của những người thuộc `frontier`.
4. Sắp xếp các video theo `(số lần, tên)` tăng dần và trả về.

### Độ phức tạp

- **Thời gian:** O(n + e + w + u log u), với `e` là số cạnh, `w` là tổng số video của nhóm được đếm và `u` là số video khác nhau.
- **Bộ nhớ:** O(n + u) cho `seen`, các tầng và bảng đếm.

### Sau bài này bạn nên biết

- "Khoảng cách đúng bằng k" trên đồ thị không trọng số = **tầng thứ k của BFS**, với điều kiện đánh dấu đã thăm.
- Tách bài thành các bước nhỏ quen thuộc (BFS, đếm, sắp xếp) giúp tránh rối.
- Sắp xếp theo khóa ghép: Python dùng tuple `(count, name)`, JS/TS/C# viết hàm so sánh hai bước.
- So sánh chuỗi theo mã ký tự (`<` trong JS, `string.CompareOrdinal` trong C#) để tránh khác biệt do locale.

### Bài nâng cao gợi ý

- [127. Word Ladder](#p0127): BFS theo tầng để tìm số bước ngắn nhất giữa hai từ.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): đếm tần suất rồi sắp xếp theo (tần suất, chữ cái), cùng tiêu chí hòa.
- [994. Rotting Oranges](#p0994): BFS đa nguồn theo tầng trên lưới.
- [863. All Nodes Distance K in Binary Tree](13-cay-nhi-phan.md#p0863): tìm mọi nút cách đúng k, phải coi cây như đồ thị vô hướng.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table, Sorting)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Graph Theory, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Graph Theory, Hash Table)
- [1202. Smallest String With Swaps](#p1202) (Array, Breadth-First Search, Hash Table, Sorting)
- [1782. Count Pairs Of Nodes](#p1782) (Array, Graph Theory, Hash Table, Sorting)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Graph Theory, Hash Table)

---

## <a id="p1319"></a>1319. Number of Operations to Make Network Connected

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) · [Lời giải 4 ngôn ngữ](../../medium/1319-number-of-operations-to-make-network-connected/)

### Bài toán hỏi gì

Có `n` máy tính đánh số `0..n-1` và một danh sách dây cáp nối từng cặp máy. Mỗi thao tác được rút một dây đang có và cắm lại giữa hai máy bất kỳ. Tìm số thao tác ít nhất để mọi máy liên lạc được với nhau; nếu không thể thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** mô phỏng việc rút và cắm dây, thử các cách khác nhau. Không gian lựa chọn khổng lồ và không có hướng đi rõ ràng.
- **Câu hỏi 1, khi nào không thể?** Một đồ thị liên thông `n` đỉnh cần **ít nhất `n - 1` cạnh** (một cây có đúng `n - 1` cạnh). Thao tác không tạo thêm dây, nên nếu tổng số dây ít hơn `n - 1` thì đáp án chắc chắn là `-1`.
- **Câu hỏi 2, nếu đủ dây thì cần mấy thao tác?** Giả sử đồ thị đang có `c` thành phần liên thông. Mỗi lần cắm lại một dây chỉ nối được tối đa **hai** thành phần, nên cần ít nhất `c - 1` thao tác.
- **Có đủ dây thừa không?** Một thành phần có `k` đỉnh chỉ cần `k - 1` dây; dây nào vượt quá là dây thừa (nằm trên chu trình), rút ra không làm thành phần đó rời ra. Tổng số dây ≥ `n - 1` đảm bảo số dây thừa ≥ `c - 1`. Vậy đáp án đúng bằng `c - 1`.
- Bài toán còn lại chỉ là **đếm thành phần liên thông**: Union-Find làm việc này gọn nhất, không cần dựng danh sách kề.

### Kiến thức cần có trước

- Đồ thị vô hướng, thành phần liên thông, tính chất cây có `n - 1` cạnh.
- Cấu trúc Union-Find (Disjoint Set Union) với nén đường đi.
- Hoặc DFS/BFS đếm thành phần, như [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Logic quyết định toàn bộ bài:

```mermaid
flowchart TD
    A["Đếm số dây m"] --> B{"m < n - 1?"}
    B -- "Có" --> X(["Trả về -1<br/>không đủ dây"])
    B -- "Không" --> C["Union-Find qua mọi dây<br/>đếm số thành phần c"]
    C --> D(["Trả về c - 1"])
```

Ví dụ `n = 6`, dây `0-1, 0-2, 0-3, 1-2, 1-3` (5 dây ≥ 5):

```mermaid
flowchart LR
    subgraph T1["Thành phần 1"]
        N0["0"] --- N1["1"]
        N0 --- N2["2"]
        N0 --- N3["3"]
        N1 --- N2
        N1 --- N3
    end
    N4["4<br/>đứng riêng"]
    N5["5<br/>đứng riêng"]
```

Có 3 thành phần nên cần 2 thao tác. Thành phần 1 có 4 đỉnh nhưng 5 dây, tức 2 dây thừa (chẳng hạn `1-2` và `1-3`), vừa đủ để nối 4 và 5 vào.

### Các bước giải

1. Nếu `len(connections) < n - 1`, trả về `-1`.
2. Khởi tạo Union-Find với `n` tập đơn, `components = n`.
3. Với mỗi dây `(u, v)`: tìm gốc của `u` và `v`; nếu khác nhau thì hợp nhất và giảm `components`.
4. Trả về `components - 1`.

### Độ phức tạp

- **Thời gian:** O(n + m · α(n)), với `m` là số dây và α là hàm Ackermann ngược (gần như hằng số).
- **Bộ nhớ:** O(n) cho mảng cha.

### Sau bài này bạn nên biết

- Hãy tìm **cận dưới** và **cận trên** của đáp án: ở đây cận dưới `c - 1` (mỗi thao tác nối tối đa hai thành phần) trùng với cách làm khả thi, nên đó là đáp án.
- Điều kiện khả thi của bài kết nối mạng thường là đếm cạnh: `m ≥ n - 1`.
- Union-Find là lựa chọn tự nhiên khi chỉ cần **biết ai thuộc nhóm nào**, không cần đường đi cụ thể.
- Đừng quên trường hợp `n = 1`: không cần dây nào, đáp án 0.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): bài đếm thành phần liên thông thuần túy, luyện Union-Find hoặc DFS.
- [684. Redundant Connection](#p0684): tìm chính dây "thừa" tạo chu trình, mặt còn lại của bài này.
- [1579. Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579): hai loại người dùng cùng chia sẻ cạnh, dùng hai Union-Find song song.
- [1584. Min Cost to Connect All Points](#p1584): nối mọi điểm với chi phí nhỏ nhất, dẫn sang cây khung nhỏ nhất (Kruskal dùng Union-Find).

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p1334"></a>1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Graph Theory, Shortest Path, Dijkstra's Algorithm, Bellman–Ford Algorithm, Floyd–Warshall Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) · [Lời giải 4 ngôn ngữ](../../medium/1334-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)

### Bài toán hỏi gì

Có `n` thành phố nối bằng các con đường hai chiều có độ dài. Với mỗi thành phố, đếm số thành phố khác đi tới được bằng đường ngắn nhất không vượt quá một ngưỡng. Trả về thành phố có số đếm nhỏ nhất; nếu hòa, lấy thành phố có số hiệu lớn nhất.

### Cách nghĩ

- Ta cần khoảng cách ngắn nhất giữa **mọi cặp** thành phố, không phải từ một nguồn. Đây là bài **đường đi ngắn nhất mọi cặp**.
- **Lựa chọn 1:** chạy Dijkstra từ từng thành phố: `n` lần, mỗi lần O(E log V). Đúng và nhanh với đồ thị thưa.
- **Lựa chọn 2, Floyd–Warshall:** với `n ≤ 100`, O(n³) = 10⁶ phép tính, rất nhẹ, và code chỉ có ba vòng lặp lồng nhau. Đây là lựa chọn tự nhiên khi `n` nhỏ.
- **Ý tưởng của Floyd–Warshall** là quy hoạch động: sau khi xét xong `k`, `dist[i][j]` là đường ngắn nhất chỉ đi qua các thành phố trung gian trong `{0, ..., k}`. Thêm thành phố `k` làm điểm dừng: hoặc không đi qua `k`, hoặc đi `i → k → j`.
- **Xử lý hòa:** duyệt thành phố theo thứ tự tăng và cập nhật khi `count <= best` (dấu bằng), thành phố có số hiệu lớn hơn sẽ tự động thắng.

### Kiến thức cần có trước

- Biểu diễn đồ thị có trọng số bằng ma trận kề.
- Ý tưởng quy hoạch động: thêm dần "tài nguyên" (ở đây là các đỉnh trung gian được phép dùng).
- Dijkstra cho một nguồn, gặp trong [743. Network Delay Time](#p0743).

### Ý tưởng và sơ đồ

Ví dụ 4 thành phố, ngưỡng 4: cạnh `0-1 (3)`, `1-2 (1)`, `1-3 (4)`, `2-3 (1)`.

```mermaid
flowchart LR
    C0["0"] -- "3" --- C1["1"]
    C1 -- "1" --- C2["2"]
    C1 -- "4" --- C3["3"]
    C2 -- "1" --- C3
```

Bước nới lỏng của Floyd–Warshall khi xét đỉnh trung gian `k`:

```mermaid
flowchart TD
    Q{"dist[i][k] + dist[k][j]<br/>nhỏ hơn dist[i][j]?"} -- "Có" --> U["dist[i][j] = dist[i][k] + dist[k][j]"]
    Q -- "Không" --> K["giữ nguyên"]
```

Sau khi chạy xong, đường ngắn nhất `1 → 3` là `1 → 2 → 3` dài 2 (thay vì cạnh trực tiếp dài 4). Số thành phố trong ngưỡng 4:

```mermaid
flowchart LR
    T0["TP 0: tới 1, 2<br/>đếm 2"] --> B["nhỏ nhất là 2<br/>TP 0 và TP 3 hòa"]
    T3["TP 3: tới 1, 2<br/>đếm 2"] --> B
    T1["TP 1: tới 0, 2, 3<br/>đếm 3"]
    T2["TP 2: tới 0, 1, 3<br/>đếm 3"]
    B --> R(["chọn số hiệu lớn hơn: 3"])
```

### Các bước giải

1. Khởi tạo `dist` bằng vô cùng, đường chéo bằng 0, gán trọng số cạnh theo cả hai chiều.
2. Với `k`, rồi `i`, rồi `j`: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`. Vòng `k` phải ở **ngoài cùng**.
3. Với mỗi thành phố `i`, đếm `j ≠ i` có `dist[i][j] ≤ ngưỡng`.
4. Giữ thành phố có số đếm nhỏ nhất, cập nhật khi `count <= best`.

### Độ phức tạp

- **Thời gian:** O(n³) cho Floyd–Warshall, thêm O(n²) để đếm.
- **Bộ nhớ:** O(n²) cho bảng khoảng cách.

### Sau bài này bạn nên biết

- Khi cần khoảng cách mọi cặp và `n` khoảng vài trăm trở xuống, Floyd–Warshall là lựa chọn gọn nhất.
- Thứ tự vòng lặp quan trọng: `k` ngoài cùng. Đặt sai thứ tự sẽ cho kết quả sai.
- Cẩn thận tràn số khi cộng hai giá trị "vô cùng": trong C# dùng `int.MaxValue / 2` hoặc bỏ qua khi `dist[i][k]` là vô cùng.
- Phá hòa bằng thứ tự duyệt và dấu `<=` thay vì so sánh phức tạp.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): đường đi ngắn nhất một nguồn với Dijkstra.
- [1462. Course Schedule IV](#p1462): dùng cùng khung Floyd–Warshall nhưng cho quan hệ "đến được" (bao đóng bắc cầu).
- [787. Cheapest Flights Within K Stops](#p0787): đường ngắn nhất có giới hạn số chặng, gần với Bellman–Ford.
- [399. Evaluate Division](#p0399): đánh giá phép chia, có thể giải bằng Floyd–Warshall trên tích các tỉ số.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Bellman–Ford Algorithm, Floyd–Warshall Algorithm, Graph Theory, Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path)
- [1976. Number of Ways to Arrive at Destination](#p1976) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path)
- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Dynamic Programming, Graph Theory, Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Shortest Path)

---

## <a id="p1345"></a>1345. Jump Game IV

**Độ khó:** Khó · **Tag:** Array, Hash Table, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-iv/) · [Lời giải 4 ngôn ngữ](../../hard/1345-jump-game-iv/)

### Bài toán hỏi gì

Bắt đầu ở chỉ số 0. Mỗi bước được sang ô bên trái, ô bên phải, hoặc nhảy tới bất kỳ chỉ số nào khác có **cùng giá trị**. Tìm số bước ít nhất để tới chỉ số cuối.

### Cách nghĩ

- Mọi bước đều tốn như nhau, nên đây là **đường đi ngắn nhất trên đồ thị không trọng số**: dùng BFS.
- **Vấn đề:** các chỉ số cùng giá trị tạo thành một "nhóm" nối với nhau đôi một. Một giá trị xuất hiện `m` lần sinh ra cỡ m² cạnh. Mảng toàn số 7 dài 5·10⁴ sẽ có hơn một tỉ cạnh, BFS ngây thơ quá chậm.
- **Quan sát then chốt:** lần đầu tiên BFS lấy ra một chỉ số có giá trị `v`, nó đã đẩy **toàn bộ** nhóm `v` vào hàng đợi với khoảng cách tốt nhất có thể. Những lần sau gặp lại giá trị `v`, quét nhóm này chỉ toàn gặp đỉnh đã thăm, hoàn toàn vô ích.
- Vậy sau khi dùng nhóm `v` một lần, **xóa nó khỏi bảng băm**. Mỗi nhóm chỉ bị quét đúng một lần, tổng công việc trở lại O(n).

### Kiến thức cần có trước

- BFS trên đồ thị không trọng số, mảng khoảng cách.
- Bảng băm từ giá trị tới danh sách chỉ số.
- BFS kinh điển [127. Word Ladder](#p0127): cũng xây cạnh "ẩn" qua các nhóm.

### Ý tưởng và sơ đồ

Với `arr = [7, 6, 9, 6, 9, 6, 9, 7]`: chỉ số 0 và chỉ số 7 đều có giá trị 7, nên nhảy một bước là tới đích.

```mermaid
flowchart LR
    I0["0 (7)"] -- "cùng giá trị" --> I7(["7 (7) đích"])
    I0 -- "+1" --> I1["1 (6)"]
    I1 -- "cùng giá trị" --> I3["3 (6)"]
    I1 -- "cùng giá trị" --> I5["5 (6)"]
```

Vòng lặp BFS với mẹo xóa nhóm:

```mermaid
flowchart TD
    Q["Lấy i khỏi hàng đợi"] --> G["Ứng viên = nhóm của arr[i]<br/>(nếu còn) + i − 1 + i + 1"]
    G --> X["Xóa nhóm arr[i] khỏi bảng băm"]
    X --> C{"Ứng viên j hợp lệ<br/>và chưa thăm?"}
    C -- "Có" --> D["dist[j] = dist[i] + 1"]
    D --> E{"j là chỉ số cuối?"}
    E -- "Có" --> R(["Trả về dist[j]"])
    E -- "Không" --> P["Đẩy j vào hàng đợi"] --> Q
    C -- "Không" --> Q
```

### Các bước giải

1. Nếu mảng chỉ có một phần tử, trả về 0.
2. Lập bảng băm: giá trị → danh sách chỉ số.
3. BFS từ chỉ số 0, `dist` khởi tạo −1 (chưa thăm).
4. Lấy `i`; ứng viên là nhóm của `arr[i]` (rồi xóa nhóm), cộng `i − 1` và `i + 1`.
5. Mỗi ứng viên hợp lệ chưa thăm nhận `dist[i] + 1`; tới chỉ số cuối thì trả về ngay.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số vào hàng đợi một lần, mỗi nhóm giá trị bị quét một lần.
- **Bộ nhớ:** O(n) cho bảng băm, mảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Khi đồ thị có những **cụm nối đôi một**, đừng xây cạnh tường minh; hãy coi cả cụm là một "cổng" và chỉ mở cổng đúng một lần.
- BFS đảm bảo lần đầu chạm tới một đỉnh là khoảng cách ngắn nhất, đó là lý do xóa nhóm là an toàn.
- Quên xóa nhóm là lỗi TLE kinh điển với mảng nhiều phần tử trùng nhau.

### Bài nâng cao gợi ý

- [1306. Jump Game III](#p1306): BFS/DFS đơn giản hơn, chỉ hỏi có tới được không.
- [815. Bus Routes](#p0815): cùng mẹo "mỗi tuyến xe chỉ duyệt một lần" trong BFS.
- [127. Word Ladder](#p0127): BFS qua các nhóm từ chung mẫu, một dạng cạnh ẩn khác.
- [1340. Jump Game V](10-quy-hoach-dong.md#p1340): biến thể nhảy theo chiều cao, giải bằng DP trên DAG.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Hash Table)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table)
- [752. Open the Lock](#p0752) (Array, Breadth-First Search, Hash Table)
- [815. Bus Routes](#p0815) (Array, Breadth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Hash Table)

---

## <a id="p1361"></a>1361. Validate Binary Tree Nodes

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/validate-binary-tree-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/1361-validate-binary-tree-nodes/)

### Bài toán hỏi gì

Có `n` nút đánh số `0..n-1`; với mỗi nút cho biết con trái và con phải (hoặc -1 nếu không có). Kiểm tra xem các liên kết này có tạo thành **đúng một** cây nhị phân chứa **tất cả** các nút hay không.

### Cách nghĩ

- **Định nghĩa lại "là một cây":** một tập cạnh cha → con là một cây duy nhất khi:
  1. mỗi nút có **nhiều nhất một cha**;
  2. có **đúng một** nút không có cha (gốc);
  3. từ gốc **đi tới được** mọi nút.
- **Cái bẫy:** điều kiện 1 và 2 chưa đủ. Ví dụ `0 → 1`, `1 → 0` (một chu trình) cùng với `2 → 3`: nút 0, 1, 3 mỗi nút có đúng một cha, chỉ nút 2 không có cha, nhưng đây rõ ràng không phải một cây. Chu trình "tách rời" ấy không có gốc riêng nên không làm sai điều kiện 2. Phải có điều kiện 3 để bắt nó.
- **Vì sao BFS từ gốc là đủ:** với điều kiện 1, mỗi nút chỉ có thể được gặp qua đúng một cạnh đi vào, nên BFS từ gốc không bao giờ thăm lại một nút, kể cả khi không dùng mảng `visited`. Đếm số nút thăm được, bằng `n` thì đạt.
- **Cách khác:** Union-Find. Với mỗi cạnh cha → con, nếu con đã có cha hoặc cha và con đã cùng tập thì sai; cuối cùng phải còn đúng một tập. Cách đếm bậc vào + BFS dễ viết và dễ giải thích hơn.

### Kiến thức cần có trước

- Bậc vào (in-degree) của nút trong đồ thị có hướng.
- BFS/DFS trên đồ thị cho dưới dạng danh sách kề.
- Tính chất của cây: `n` nút thì `n - 1` cạnh, liên thông, không chu trình (xem [684. Redundant Connection](#p0684)).

### Ý tưởng và sơ đồ

Quy trình kiểm tra:

```mermaid
flowchart TD
    A["Đếm bậc vào từ leftChild và rightChild"] --> B{"Có nút bậc vào ≥ 2?"}
    B -- "Có" --> F1(["false: hai cha"])
    B -- "Không" --> C{"Số nút bậc vào 0<br/>bằng đúng 1?"}
    C -- "Không" --> F2(["false: không có gốc<br/>hoặc nhiều gốc"])
    C -- "Có" --> D["BFS từ gốc, đếm số nút thăm"]
    D --> E{"Đếm được n nút?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> F3(["false: có phần tách rời"])
```

Trường hợp bẫy chu trình, `n = 4`, liên kết `0 → 1`, `1 → 0`, `2 → 3`:

```mermaid
flowchart LR
    N2["2: gốc duy nhất"] --> N3["3"]
    N0["0"] --> N1["1"]
    N1 --> N0
```

Bậc vào: nút 0, 1, 3 đều bằng 1, nút 2 bằng 0, qua được hai bước kiểm tra đầu. BFS từ 2 chỉ thăm được 2 và 3, tức 2 nút < 4, nên trả về false.

### Các bước giải

1. Tính bậc vào của mọi nút; gặp bậc 2 thì trả về false ngay.
2. Tìm các nút có bậc vào 0; nếu không đúng một nút thì trả về false.
3. BFS từ gốc, đếm số nút thăm được.
4. Trả về `count == n`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút và mỗi cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n) cho mảng bậc vào và hàng đợi.

### Sau bài này bạn nên biết

- "Là một cây" = **một cha cho mỗi nút + một gốc + liên thông**. Thiếu điều kiện liên thông sẽ bỏ sót chu trình tách rời.
- Bậc vào là công cụ rẻ để tìm gốc và phát hiện nút có nhiều cha.
- Khi cấu trúc đảm bảo mỗi nút chỉ có một đường vào, BFS không cần mảng `visited`; nếu không có đảm bảo đó thì phải có.
- Union-Find là lựa chọn thay thế tự nhiên cho các bài kiểm tra liên thông và chu trình.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): tìm cạnh thừa khiến đồ thị vô hướng không còn là cây, dùng Union-Find.
- [685. Redundant Connection II](#p0685): phiên bản có hướng, kết hợp đúng hai điều kiện "hai cha" và "chu trình" như bài này.
- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): chỉ dùng bậc vào để tìm các "gốc".
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): kiểm tra tính hợp lệ của cây bằng cách đếm khe trống.

### Bài liên quan (cùng tag)

- [2368. Reachable Nodes With Restrictions](#p2368) (Breadth-First Search, Depth-First Search, Graph Theory, Tree, Union-Find)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1368"></a>1368. Minimum Cost to Make at Least One Valid Path in a Grid

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../hard/1368-minimum-cost-to-make-at-least-one-valid-path-in-a-grid/)

### Bài toán hỏi gì

Mỗi ô của lưới chứa một mũi tên (1 sang phải, 2 sang trái, 3 xuống, 4 lên). Xuất phát từ ô trên cùng bên trái và đi theo mũi tên, ta muốn tới ô dưới cùng bên phải. Có thể đổi hướng mũi tên của một ô với chi phí 1 (mỗi ô đổi tối đa một lần). Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Cách nghĩ sai thường gặp:** đi theo mũi tên tới khi bị kẹt rồi "sửa" chỗ kẹt. Tham lam kiểu này không biết nên sửa ở đâu và theo hướng nào, rất dễ sai.
- **Chuyển sang đồ thị:** mỗi ô là một đỉnh, nối với tối đa 4 ô kề. Đi đúng hướng mũi tên của ô hiện tại thì **miễn phí** (trọng số 0); đi hướng khác nghĩa là phải đổi mũi tên, **mất 1** (trọng số 1). Bài toán trở thành **đường đi ngắn nhất** từ góc trên trái tới góc dưới phải.
- **Điều kiện "đổi tối đa một lần" có làm hỏng mô hình không?** Không: đường đi tối ưu không bao giờ quay lại một ô đã đi qua (quay lại chỉ tốn thêm), nên mỗi ô bị đổi nhiều nhất một lần.
- **Chọn thuật toán:** Dijkstra với heap giải được trong O(mn log(mn)). Nhưng trọng số chỉ là 0 hoặc 1, nên dùng **BFS 0-1** với hàng đợi hai đầu (deque):
  - đỉnh đến bằng cạnh 0 được đẩy vào **đầu** deque (cùng khoảng cách với đỉnh hiện tại);
  - đỉnh đến bằng cạnh 1 được đẩy vào **cuối** (khoảng cách lớn hơn 1).
  - Nhờ vậy deque luôn chứa các khoảng cách `d` rồi `d + 1` theo thứ tự tăng dần, đúng như heap của Dijkstra, nhưng mỗi thao tác chỉ O(1).
- Một đỉnh có thể được đẩy vào deque nhiều lần nếu khoảng cách của nó được cải thiện; chỉ cần kiểm tra `d + w < dist[...]` trước khi đẩy.

### Kiến thức cần có trước

- BFS trên lưới và mảng hướng đi.
- Thuật toán Dijkstra, như [743. Network Delay Time](#p0743).
- Hàng đợi hai đầu (deque).

### Ý tưởng và sơ đồ

Lưới `[[1, 1, 1, 1], [2, 2, 2, 2], [1, 1, 1, 1], [2, 2, 2, 2]]`: đi sang phải miễn phí tới cuối hàng 0, đổi một mũi tên để xuống, đi trái miễn phí, lại đổi để xuống...

```mermaid
flowchart LR
    A["Hàng 0: →→→→<br/>chi phí 0"] -- "đổi 1 lần<br/>để xuống" --> B["Hàng 1: ←←←←<br/>chi phí 1"]
    B -- "đổi 1 lần<br/>để xuống" --> C["Hàng 2: →→→→<br/>chi phí 2"]
    C -- "đổi 1 lần<br/>để xuống" --> D["Hàng 3: đích<br/>chi phí 3"]
```

Mỗi bước của BFS 0-1:

```mermaid
flowchart TD
    P["Lấy ô đầu deque, khoảng cách d"] --> T{"Là ô đích?"}
    T -- "Có" --> R(["Trả về d"])
    T -- "Không" --> K["Xét 4 hướng k"]
    K --> W{"Mũi tên của ô = k + 1?"}
    W -- "Có, w = 0" --> F["Nếu d < dist[kề]:<br/>cập nhật, đẩy vào ĐẦU"]
    W -- "Không, w = 1" --> B["Nếu d + 1 < dist[kề]:<br/>cập nhật, đẩy vào CUỐI"]
```

### Các bước giải

1. `dist` = vô cực, trừ `dist[0][0] = 0`; deque chứa ô `(0, 0)`.
2. Lấy ô ở đầu deque. Nếu là ô đích, trả về khoảng cách của nó.
3. Với mỗi hướng `k` (phải, trái, xuống, lên), tính ô kề; bỏ qua nếu ra ngoài lưới.
4. Trọng số `w = 0` nếu mũi tên của ô hiện tại là `k + 1`, ngược lại `w = 1`.
5. Nếu `dist + w` tốt hơn, cập nhật và đẩy vào đầu (w = 0) hoặc cuối (w = 1).

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô được nới lỏng một số hằng lần, mỗi lần xét 4 cạnh.
- **Bộ nhớ:** O(m · n) cho mảng khoảng cách và deque.

### Sau bài này bạn nên biết

- Bài "sửa ít nhất để có đường đi" thường là **đường đi ngắn nhất** trong đồ thị mà "đi theo sẵn có" tốn 0 và "sửa" tốn 1.
- Trọng số chỉ gồm 0 và 1 → **BFS 0-1** thay Dijkstra: đơn giản hơn và bỏ được log.
- Trước khi dùng mô hình đồ thị, kiểm tra xem các ràng buộc phụ (ở đây là "đổi mỗi ô một lần") có tự động được thỏa ở lời giải tối ưu không.
- JavaScript không có deque sẵn; dùng bộ đệm vòng (ring buffer) để thao tác ở hai đầu đều O(1).

### Bài nâng cao gợi ý

- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): phá chướng ngại vật tốn 1, ô trống tốn 0; BFS 0-1 kinh điển.
- [1631. Path With Minimum Effort](#p1631): đường đi trên lưới với chi phí là chênh lệch lớn nhất; Dijkstra hoặc tìm kiếm nhị phân.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (số lần phá còn lại).
- [743. Network Delay Time](#p0743): Dijkstra cơ bản để so sánh với BFS 0-1.

### Bài liên quan (cùng tag)

- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (0-1 BFS, Array, Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [743. Network Delay Time](#p0743) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Dijkstra's Algorithm, Heap (Priority Queue), Matrix)
- [1514. Path with Maximum Probability](#p1514) (Array, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p1376"></a>1376. Time Needed to Inform All Employees

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/time-needed-to-inform-all-employees/) · [Lời giải 4 ngôn ngữ](../../medium/1376-time-needed-to-inform-all-employees/)

### Bài toán hỏi gì

Công ty có `n` nhân viên tạo thành một cây, người đứng đầu là gốc. Mỗi quản lý cần một số phút cố định để báo tin cho tất cả cấp dưới trực tiếp, rồi những người này lại báo tiếp xuống dưới. Hỏi sau bao nhiêu phút thì người cuối cùng nhận được tin.

### Cách nghĩ

- Thoạt nhìn giống mô phỏng theo thời gian: phút nào ai biết tin. Nhưng các nhánh báo tin **song song và độc lập**: tin đi xuống nhánh này không làm chậm nhánh kia.
- **Câu hỏi mở khóa:** một nhân viên `x` nhận tin lúc nào? Đúng bằng **tổng `informTime` của mọi quản lý trên đường đi từ gốc xuống `x`** (không tính chính `x`).
- Vậy đáp án là **đường đi có trọng số dài nhất từ gốc xuống một nút**, tức "độ sâu có trọng số" lớn nhất của cây. Đây là bài độ sâu cây quen thuộc, chỉ khác là mỗi cạnh có trọng số bằng thời gian báo tin của nút cha.
- Dữ liệu cho dạng "mảng cha" (`manager[i]`), muốn đi từ gốc xuống thì phải **đảo chiều thành danh sách con**. Sau đó DFS hoặc BFS mang theo thời gian đến nơi.
- Cây có thể là một chuỗi dài 10⁵ nút, nên dùng **ngăn xếp tường minh** thay cho đệ quy để tránh tràn stack.

### Kiến thức cần có trước

- Biểu diễn cây bằng mảng cha và danh sách kề.
- Độ sâu lớn nhất của cây: [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104).
- DFS bằng ngăn xếp.

### Ý tưởng và sơ đồ

Ví dụ: trưởng phòng 0 mất 5 phút báo cho 1 và 2; nhân viên 1 mất 3 phút báo cho 3; nhân viên 2 mất 7 phút báo cho 4.

```mermaid
flowchart TD
    N0["0 (head)<br/>nhận lúc 0<br/>informTime = 5"] -- "+5" --> N1["1<br/>nhận lúc 5<br/>informTime = 3"]
    N0 -- "+5" --> N2["2<br/>nhận lúc 5<br/>informTime = 7"]
    N1 -- "+3" --> N3["3<br/>nhận lúc 8"]
    N2 -- "+7" --> N4["4<br/>nhận lúc 12"]
    N4 --> R(["Đáp án: max = 12"])
```

Quá trình duyệt bằng ngăn xếp, mỗi phần tử là cặp (nhân viên, thời điểm nhận tin):

```mermaid
flowchart LR
    A["Đẩy (0, 0)"] --> B["Lấy (0, 0)<br/>đẩy (1, 5), (2, 5)"]
    B --> C["Lấy (2, 5)<br/>đẩy (4, 12)"]
    C --> D["Lấy (4, 12)<br/>best = 12"]
    D --> E["Lấy (1, 5)<br/>đẩy (3, 8)"]
    E --> F["Lấy (3, 8)<br/>best vẫn 12"]
```

Thứ tự lấy ra không quan trọng: mỗi nút mang sẵn thời điểm của riêng nó.

### Các bước giải

1. Dựng `children[m]` từ mảng `manager` (bỏ qua `-1` của người đứng đầu).
2. Đẩy `(headID, 0)` vào ngăn xếp.
3. Lấy `(emp, time)` ra, cập nhật `best = max(best, time)`.
4. Với mỗi cấp dưới `c` của `emp`, đẩy `(c, time + informTime[emp])`.
5. Ngăn xếp rỗng thì trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nhân viên được thăm đúng một lần.
- **Bộ nhớ:** O(n) cho danh sách con và ngăn xếp.

### Sau bài này bạn nên biết

- "Lan truyền song song trên cây" = **đường đi dài nhất từ gốc**; không cần mô phỏng từng phút.
- Trọng số nằm ở **nút cha** (thời gian người cha báo tin), nên khi đi xuống phải cộng `informTime` của cha chứ không phải của con. Nhân viên lá có `informTime = 0`, cộng hay không cũng như nhau, nhưng đừng cộng nhầm vào chính mình.
- Từ mảng cha, có thể giải không cần dựng cây: với mỗi nút, leo lên gốc và ghi nhớ kết quả (memo). Cách đó cũng O(n) nhưng dễ sai hơn.
- Cây sâu thì tránh đệ quy hoặc tăng giới hạn đệ quy.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): cùng câu hỏi "khi nào nút cuối nhận tín hiệu" nhưng trên đồ thị có chu trình, cần Dijkstra.
- [1443. Minimum Time to Collect All Apples in a Tree](#p1443): DFS trên cây dựng từ danh sách cạnh, cộng chi phí đi và về.
- [1377. Frog Position After T Seconds](#p1377): cũng lan từ gốc xuống, nhưng mang theo xác suất thay vì thời gian.

### Bài liên quan (cùng tag)

- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1377"></a>1377. Frog Position After T Seconds

**Độ khó:** Khó · **Tag:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/frog-position-after-t-seconds/) · [Lời giải 4 ngôn ngữ](../../hard/1377-frog-position-after-t-seconds/)

### Bài toán hỏi gì

Một con ếch bắt đầu ở đỉnh 1 của một cây vô hướng. Mỗi giây nó nhảy ngẫu nhiên đều sang một đỉnh kề **chưa từng ghé**; nếu không còn đỉnh nào như vậy thì nó đứng yên mãi mãi. Tính xác suất sau đúng `t` giây con ếch đứng ở đỉnh `target`.

### Cách nghĩ

- **Ngây thơ:** mô phỏng phân phối xác suất theo từng giây, mỗi trạng thái gồm vị trí và tập đỉnh đã thăm. Tập đã thăm làm số trạng thái bùng nổ, rất nặng nề.
- **Quan sát then chốt:** treo cây tại đỉnh 1. Con ếch chỉ được nhảy sang đỉnh chưa thăm, mà cha của nó thì đã thăm rồi. Vậy "đỉnh kề chưa thăm" **chính là các con** của đỉnh hiện tại. Con ếch luôn **đi xuống**, đi theo **một đường duy nhất** từ gốc. Tập đã thăm không còn là trạng thái cần nhớ.
- Do đó xác suất đến một đỉnh là **tích** của `1 / (số con)` dọc đường từ gốc tới nó, và thời điểm đến là đúng **độ sâu** của nó. Một lượt BFS tính được cả hai cho mọi đỉnh.
- Phần khó là **thời gian**: ếch có mặt ở `target` lúc giây thứ `t` khi nào?
  - Độ sâu `d > t`: chưa kịp tới, xác suất 0.
  - `d == t`: vừa tới đúng lúc, xác suất bằng xác suất đường đi.
  - `d < t`: tới sớm. Nó chỉ ở lại nếu **không còn con** (là lá); nếu còn con, giây tiếp theo nó **bắt buộc** nhảy đi, xác suất 0.
- Bẫy hay gặp: đỉnh 1 khi `n = 1` không có con, ếch đứng yên, đáp án 1. Và với đỉnh 1 có đúng một láng giềng, đỉnh 1 **không** phải lá theo nghĩa của bài (nó vẫn có con).

### Kiến thức cần có trước

- BFS trên cây cho bởi danh sách cạnh, tính độ sâu.
- Xác suất của các lựa chọn độc lập nối tiếp: nhân các xác suất.
- Bài lan từ gốc xuống: [1376. Time Needed to Inform All Employees](#p1376).

### Ý tưởng và sơ đồ

Cây mẫu: 1 nối 2, 3, 7; 2 nối 4, 6; 3 nối 5. Xác suất đến mỗi đỉnh khi treo tại 1:

```mermaid
flowchart TD
    V1["1<br/>p = 1, sâu 0"] -- "1/3" --> V2["2<br/>p = 1/3, sâu 1"]
    V1 -- "1/3" --> V3["3<br/>p = 1/3, sâu 1"]
    V1 -- "1/3" --> V7["7 (lá)<br/>p = 1/3, sâu 1"]
    V2 -- "1/2" --> V4["4 (lá)<br/>p = 1/6, sâu 2"]
    V2 -- "1/2" --> V6["6 (lá)<br/>p = 1/6, sâu 2"]
    V3 -- "1/1" --> V5["5 (lá)<br/>p = 1/3, sâu 2"]
```

Quyết định cuối cùng chỉ phụ thuộc độ sâu `d` của `target` và việc nó có con hay không:

```mermaid
flowchart TD
    A["target có độ sâu d, xác suất p"] --> Q1{"d > t ?"}
    Q1 -- "Có" --> Z1(["0: chưa kịp tới"])
    Q1 -- "Không" --> Q2{"d == t ?"}
    Q2 -- "Có" --> P1(["p: tới đúng lúc"])
    Q2 -- "Không, tới sớm" --> Q3{"target còn con?"}
    Q3 -- "Còn" --> Z2(["0: buộc phải nhảy đi"])
    Q3 -- "Không, là lá" --> P2(["p: đứng yên tại chỗ"])
```

Với `t = 2, target = 4`: `d = 2 = t`, đáp án 1/6. Với `t = 1, target = 7`: đáp án 1/3. Với `t = 20, target = 6`: tới sớm nhưng 6 là lá, vẫn 1/6.

### Các bước giải

1. Dựng danh sách kề từ các cạnh.
2. BFS từ đỉnh 1 với `depth[1] = 0`, `prob[1] = 1`.
3. Khi lấy đỉnh `u` ra, gom các láng giềng chưa thăm (số lượng `c`); mỗi đỉnh `v` trong đó nhận `depth[v] = depth[u] + 1`, `prob[v] = prob[u] / c`.
4. Với `d = depth[target]`: áp dụng ba trường hợp ở trên. "Còn con" nghĩa là có láng giềng sâu hơn `d`.

### Độ phức tạp

- **Thời gian:** O(n), BFS thăm mỗi đỉnh và cạnh một lần.
- **Bộ nhớ:** O(n) cho danh sách kề, độ sâu và xác suất.

### Sau bài này bạn nên biết

- "Không quay lại đỉnh đã thăm" trên **cây** đồng nghĩa với "chỉ đi xuống" khi treo cây ở điểm xuất phát. Ràng buộc tưởng phức tạp biến mất.
- Xác suất dọc đường đi là **tích**; tính dần khi BFS, không cần duyệt lại.
- Cẩn thận ranh giới thời gian: tới sớm chưa chắc ở lại. Ba trường hợp `d > t`, `d == t`, `d < t` phải tách bạch.
- Số con của một đỉnh là số láng giềng **trừ cha**, không phải bậc của đỉnh (trừ gốc). Đếm láng giềng chưa thăm trong BFS là cách tự nhiên để có đúng con số này.
- Kết quả là số thực, so sánh với sai số nhỏ.

### Bài nâng cao gợi ý

- [688. Knight Probability in Chessboard](10-quy-hoach-dong.md#p0688): lan xác suất theo từng bước trên lưới bằng quy hoạch động.
- [837. New 21 Game](10-quy-hoach-dong.md#p0837): xác suất với cửa sổ trượt, khi các trạng thái chồng lấn nhau thay vì tạo thành cây.
- [1443. Minimum Time to Collect All Apples in a Tree](#p1443): cũng treo cây tại đỉnh 0 rồi DFS, nhưng tính chi phí thay vì xác suất.

### Bài liên quan (cùng tag)

- [1361. Validate Binary Tree Nodes](#p1361) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2368. Reachable Nodes With Restrictions](#p2368) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2467. Most Profitable Path in a Tree](#p2467) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2477. Minimum Fuel Cost to Report to the Capital](#p2477) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [3203. Find Minimum Diameter After Merging Two Trees](#p3203) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1391"></a>1391. Check if There is a Valid Path in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/1391-check-if-there-is-a-valid-path-in-a-grid/)

### Bài toán hỏi gì

Mỗi ô của lưới là một đoạn đường thuộc một trong sáu loại, mỗi loại nối hai trong bốn cạnh của ô (trái-phải, trên-dưới, hoặc một trong bốn kiểu rẽ góc). Không được xoay đoạn đường. Hỏi từ ô trên cùng bên trái có đi theo đường tới được ô dưới cùng bên phải không.

### Cách nghĩ

- Đây là bài **tìm đường trên đồ thị ẩn**: mỗi ô là một đỉnh, cạnh nối hai ô kề nhau khi chúng thật sự thông nhau. Câu hỏi chỉ là "đỉnh cuối có thuộc cùng thành phần liên thông với đỉnh đầu không", nên DFS, BFS hay Union-Find đều được.
- **Cái bẫy:** chỉ nhìn ô hiện tại là chưa đủ. Ô `(r, c)` mở sang phải chưa có nghĩa là đi được sang phải; ô bên phải còn phải **mở về bên trái**. Ví dụ một đoạn ngang đứng cạnh một đoạn dọc thì không thông nhau dù đoạn ngang chỉ thẳng vào nó.
- Vậy điều kiện nối là **hai chiều**: ô hiện tại mở hướng `d` và ô kề mở hướng ngược lại của `d`.
- Mã hóa gọn: đánh số hướng `0 trái, 1 phải, 2 lên, 3 xuống`. Khi đó hướng ngược của `d` chính là `d ^ 1` (0↔1, 2↔3). Một bảng `OPEN[t]` liệt kê hai hướng mà loại đường `t` mở ra, thay cho một loạt `if` dài.
- Mỗi ô chỉ có hai lối, nên đồ thị là các đường thẳng và các vòng. Mảng `seen` ngăn ta đi vòng mãi.

### Kiến thức cần có trước

- DFS/BFS trên lưới, mảng đánh dấu đã thăm, như [200. Number of Islands](#p0200).
- Biểu diễn hướng bằng mảng `dr`, `dc`.
- (Tùy chọn) Union-Find để gộp các ô thông nhau.

### Ý tưởng và sơ đồ

Bảng mở hướng của sáu loại đường:

```mermaid
flowchart LR
    T1["1: trái + phải"]
    T2["2: lên + xuống"]
    T3["3: trái + xuống"]
    T4["4: phải + xuống"]
    T5["5: trái + lên"]
    T6["6: phải + lên"]
```

Lấy lưới `[[2, 4, 3], [6, 5, 2]]`. Từ `(0,0)` loại 2 (lên-xuống): đi xuống `(1,0)` loại 6 có mở "lên" nên hợp lệ. Từ `(1,0)` đi phải tới `(1,1)` loại 5 có mở "trái"; từ đó đi lên `(0,1)` loại 4 có mở "xuống"; rồi sang phải `(0,2)` loại 3 có mở "trái"; cuối cùng xuống `(1,2)` loại 2 có mở "lên": tới đích.

```mermaid
flowchart LR
    A["(0,0) loại 2"] -- "xuống" --> B["(1,0) loại 6"]
    B -- "phải" --> C["(1,1) loại 5"]
    C -- "lên" --> D["(0,1) loại 4"]
    D -- "phải" --> E["(0,2) loại 3"]
    E -- "xuống" --> F(["(1,2) loại 2: đích"])
```

Kiểm tra cho mỗi bước đi:

```mermaid
flowchart TD
    P["Ô (r, c), hướng d trong OPEN[grid[r][c]]"] --> Q{"Ô kề nằm trong lưới<br/>và chưa thăm?"}
    Q -- "Không" --> SKIP["Bỏ qua"]
    Q -- "Có" --> W{"Ô kề có mở hướng d ^ 1?"}
    W -- "Không" --> SKIP
    W -- "Có" --> PUSH["Đánh dấu, đưa vào ngăn xếp"]
```

### Các bước giải

1. Lập bảng `OPEN` cho sáu loại đường và hai mảng `DR`, `DC`.
2. Đưa `(0, 0)` vào ngăn xếp, đánh dấu đã thăm.
3. Lấy một ô ra; nếu là ô đích, trả về `true`.
4. Với mỗi hướng `d` mà ô này mở: tính ô kề, bỏ qua nếu ra ngoài lưới, đã thăm, hoặc ô kề không mở hướng `d ^ 1`; ngược lại đánh dấu và đưa vào ngăn xếp.
5. Ngăn xếp rỗng mà chưa tới đích thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được thăm tối đa một lần.
- **Bộ nhớ:** O(m · n) cho mảng đánh dấu và ngăn xếp.

### Sau bài này bạn nên biết

- Với lưới có "cổng" hay "tường" trên cạnh, cạnh nối phải được **kiểm tra từ cả hai phía**.
- Mẹo `d ^ 1` để lấy hướng ngược chỉ đúng khi đánh số hướng theo cặp (0,1) và (2,3).
- Mã hóa luật bằng **bảng dữ liệu** thay cho chuỗi `if` giúp code ngắn và ít lỗi.
- Dùng ngăn xếp tường minh thay cho đệ quy để tránh tràn stack trên lưới lớn (tới 300 × 300).

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): DFS/BFS trên lưới cơ bản nhất.
- [1631. Path With Minimum Effort](#p1631): tìm đường trên lưới nhưng có trọng số, cần Dijkstra hoặc tìm kiếm nhị phân kết hợp BFS.
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368): mỗi ô chỉ một hướng, được phép đổi hướng với chi phí, giải bằng 0-1 BFS.
- [959. Regions Cut By Slashes](#p0959): lưới có ký tự chia ô, giải gọn bằng Union-Find.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1443"></a>1443. Minimum Time to Collect All Apples in a Tree

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1443-minimum-time-to-collect-all-apples-in-a-tree/)

### Bài toán hỏi gì

Có một cây vô hướng `n` đỉnh, một số đỉnh có táo. Xuất phát từ đỉnh 0, mỗi lần đi qua một cạnh mất 1 giây; cần thu hết táo rồi quay về đỉnh 0. Tìm thời gian ngắn nhất.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đường đi, thử thứ tự thăm các quả táo: số thứ tự bùng nổ, và cũng không cần thiết.
- **Câu hỏi đúng:** thay vì nghĩ về **đường đi**, hãy nghĩ về **từng cạnh**: cạnh nào bắt buộc phải đi, và đi mấy lần?
- Gốc cây tại 0. Xét cạnh nối đỉnh `v` với cha của nó. Nếu cây con của `v` có táo, ta buộc phải đi xuống qua cạnh này và đi lên lại: đúng **2 lần**. Nếu cây con không có táo, không có lý do gì để đi xuống.
- Một hành trình DFS chỉ đi vào các cây con có táo sẽ đi mỗi cạnh cần thiết đúng 2 lần, nên đây cũng là cận dưới đạt được. Đáp án là `2 ×` số đỉnh khác gốc có cây con chứa táo.
- "Cây con có táo không?" là một thông tin **tổng hợp từ dưới lên**: đỉnh `v` cần nếu bản thân có táo hoặc một con của nó cần. Đây là DP trên cây đơn giản nhất.
- Bẫy: cạnh cho dưới dạng `[a, b]` **không** đảm bảo `a` là cha. Phải dựng danh sách kề vô hướng và tự tìm cha bằng BFS/DFS từ 0.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề, duyệt BFS/DFS để định gốc.
- Ý tưởng DP trên cây: thông tin của cha được tính từ thông tin của các con, như trong [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Xử lý thứ tự "con trước cha" bằng cách duyệt ngược thứ tự BFS (tránh đệ quy sâu).

### Ý tưởng và sơ đồ

Cây mẫu, đỉnh có táo được đánh dấu (táo):

```mermaid
flowchart TD
    N0["0"] --> N1["1"]
    N0 --> N2["2 (táo)"]
    N1 --> N4["4 (táo)"]
    N1 --> N5["5 (táo)"]
    N2 --> N3["3"]
    N2 --> N6["6"]
```

Các cạnh phía trên 1, 2, 4, 5 cần đi (cây con có táo); các cạnh phía trên 3 và 6 thì không. Đáp án: `4 × 2 = 8`.

Quyết định cho từng đỉnh khi duyệt từ dưới lên:

```mermaid
flowchart TD
    V["Đỉnh v (khác gốc), các con đã xử lý xong"] --> Q{"need[v]?<br/>(có táo hoặc con cần)"}
    Q -- "Có" --> A["Cộng 2 giây<br/>đặt need[cha] = true"]
    Q -- "Không" --> B["Bỏ qua cạnh này"]
```

### Các bước giải

1. Dựng danh sách kề vô hướng từ `edges`.
2. BFS từ đỉnh 0 để có thứ tự duyệt và mảng `parent`.
3. Khởi tạo `need = hasApple`.
4. Duyệt thứ tự BFS **từ cuối về đầu**, bỏ qua gốc: nếu `need[v]` thì cộng 2 và đặt `need[parent[v]] = true`.
5. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng phụ.

### Sau bài này bạn nên biết

- Với bài "đi hết rồi quay về" trên cây, hãy đếm **mỗi cạnh** được đi bao nhiêu lần thay vì dựng đường đi.
- Thông tin "cây con có chứa X" lan từ lá lên gốc: một mẫu DP trên cây rất phổ biến.
- Duyệt ngược thứ tự BFS cho thứ tự "con trước cha" mà không cần đệ quy.
- Đừng tin hướng của cạnh trong đầu vào; luôn tự định gốc.

### Bài nâng cao gợi ý

- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): cũng đếm lưu lượng qua từng cạnh, tính từ cây con.
- [1377. Frog Position After T Seconds](#p1377): duyệt cây vô hướng từ gốc 0, cần tự xác định cha con.
- [2603. Collect Coins in a Tree](#p2603): phiên bản khó hơn, được thu từ khoảng cách 2 và được chọn điểm xuất phát.
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124): DP trên cây kinh điển, gộp thông tin từ hai cây con.

### Bài liên quan (cùng tag)

- [865. Smallest Subtree with all the Deepest Nodes](13-cay-nhi-phan.md#p0865) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](13-cay-nhi-phan.md#p1123) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [1519. Number of Nodes in the Sub-Tree With the Same Label](#p1519) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (DP on Trees, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [690. Employee Importance](#p0690) (Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p1462"></a>1462. Course Schedule IV

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule-iv/) · [Lời giải 4 ngôn ngữ](../../medium/1462-course-schedule-iv/)

### Bài toán hỏi gì

Có `n` khóa học và các cặp điều kiện tiên quyết trực tiếp `[a, b]` (phải học `a` trước `b`), không có chu trình. Với mỗi truy vấn `[u, v]`, trả lời `u` có phải là điều kiện tiên quyết của `v` hay không, kể cả gián tiếp qua một chuỗi khóa học.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, chạy BFS/DFS từ `u` xem có tới được `v` không. Mỗi truy vấn O(n + E); với tới 10⁴ truy vấn và đồ thị dày (E tới khoảng 5 000) thì vẫn chạy được nhưng lặp lại rất nhiều công việc giống nhau.
- **Quan sát:** đồ thị nhỏ (`n ≤ 100`) còn số truy vấn lớn. Đó là tín hiệu nên **tiền xử lý toàn bộ bảng "ai tới được ai"** (bao đóng bắc cầu) một lần, rồi trả lời mỗi truy vấn trong O(1). Bảng `n × n` chỉ có 10⁴ ô.
- **Tính bảng thế nào?** Nếu biết đầy đủ tập tiên quyết của `u`, thì với cạnh `u → v`, tập tiên quyết của `v` nhận thêm `u` **và toàn bộ** tập của `u`. Vấn đề là phải xử lý `u` **sau khi** tập của nó đã đầy đủ, tức là theo **thứ tự tô-pô**. Thuật toán Kahn cho ta đúng thứ tự đó: một nút chỉ được lấy ra khi mọi cạnh đi vào nó đã được xử lý.
- **Cách thay thế:** Floyd-Warshall cho bao đóng bắc cầu, `reach[i][j] |= reach[i][k] && reach[k][j]` với ba vòng lặp lồng nhau, O(n³) = 10⁶. Ngắn gọn và cũng đúng; cách tô-pô nhanh hơn khi đồ thị thưa.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào, sắp xếp tô-pô bằng thuật toán Kahn: [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).
- Bao đóng bắc cầu và ý tưởng Floyd-Warshall.
- Đánh đổi "tiền xử lý một lần, truy vấn O(1)".

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, các cạnh `1 → 2`, `1 → 0`, `2 → 0`. Thứ tự tô-pô là 1, 2, 0:

```mermaid
flowchart LR
    C1["Khóa 1<br/>tiên quyết: {}"] --> C2["Khóa 2<br/>tiên quyết: {1}"]
    C1 --> C0["Khóa 0<br/>tiên quyết: {1, 2}"]
    C2 --> C0
```

Khi xử lý cạnh `2 → 0`, khóa 0 nhận `2` và toàn bộ tập của khóa 2 (tức là `1`). Truy vấn `[1, 0]` và `[1, 2]` đều trả về `true`.

Vòng lặp chính của thuật toán:

```mermaid
flowchart TD
    I["Đưa mọi khóa có bậc vào 0 vào hàng đợi"] --> P{"Hàng đợi rỗng?"}
    P -- "Có" --> A(["Trả lời truy vấn [u, v]<br/>bằng pre[v][u]"])
    P -- "Không" --> U["Lấy u ra<br/>(tập tiên quyết của u đã đầy đủ)"]
    U --> E["Với mỗi cạnh u → v:<br/>pre[v][u] = true<br/>pre[v] |= pre[u]"]
    E --> D["Giảm bậc vào của v;<br/>bằng 0 thì đưa v vào hàng đợi"]
    D --> P
```

### Các bước giải

1. Dựng danh sách kề và mảng bậc vào từ các cặp tiên quyết.
2. Tạo bảng `pre` kích thước `n × n` toàn `false`; đưa các khóa có bậc vào 0 vào hàng đợi.
3. Lấy `u` ra; với mỗi `v` kề: đặt `pre[v][u] = true`, chép mọi ô `true` của hàng `pre[u]` sang hàng `pre[v]`, giảm bậc vào của `v` và đưa vào hàng đợi khi bằng 0.
4. Trả lời mỗi truy vấn `[u, v]` bằng `pre[v][u]`.

### Độ phức tạp

- **Thời gian:** O(n·E + q): mỗi cạnh chép một hàng `n` ô; tệ nhất O(n³) khi đồ thị dày, cộng O(1) mỗi truy vấn.
- **Bộ nhớ:** O(n²) cho bảng.

### Sau bài này bạn nên biết

- **Thứ tự tô-pô** đảm bảo khi xử lý một nút thì mọi thông tin "từ phía trước" đã đầy đủ: đây là nền tảng của DP trên DAG.
- Khi đồ thị nhỏ mà truy vấn nhiều, **tiền xử lý bao đóng bắc cầu** rồi trả lời O(1).
- Chú ý chiều của truy vấn: `[u, v]` hỏi `u` có đứng trước `v` không, tức là tra `pre[v][u]`, rất dễ nhầm chiều.
- Có thể tăng tốc bằng bitset: mỗi hàng là một số nguyên lớn, phép "chép hàng" thành một phép OR.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): chỉ hỏi có chu trình hay không, bài nhập môn của sắp xếp tô-pô.
- [210. Course Schedule II](#p0210): trả về chính thứ tự tô-pô.
- [399. Evaluate Division](#p0399): truy vấn trên đồ thị có trọng số, có thể giải bằng Floyd-Warshall hoặc DFS.
- [2192. All Ancestors of a Node in a Directed Acyclic Graph](#p2192): liệt kê tập tổ tiên của mọi nút, cùng kỹ thuật lan truyền theo thứ tự tô-pô.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p1466"></a>1466. Reorder Routes to Make All Paths Lead to the City Zero

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/) · [Lời giải 4 ngôn ngữ](../../medium/1466-reorder-routes-to-make-all-paths-lead-to-the-city-zero/)

### Bài toán hỏi gì

Có `n` thành phố nối bởi `n - 1` con đường một chiều; nếu bỏ qua chiều thì các con đường tạo thành một cây. Hỏi phải đảo chiều ít nhất bao nhiêu con đường để từ mọi thành phố đều lái xe được về thành phố 0.

### Cách nghĩ

- **Ngây thơ:** thử đảo từng tập con đường rồi kiểm tra; số tập là 2^(n-1), bất khả thi. Hoặc với mỗi thành phố tìm đường về 0 rồi đếm cạnh sai, O(n²) và dễ đếm trùng.
- **Quan sát mở khóa:** đồ thị vô hướng là **cây**, nên giữa 0 và mỗi thành phố có **đúng một** đường đi. Vì thế mỗi con đường có một chiều "đúng" duy nhất: chiều **hướng về 0**. Không có lựa chọn nào khác, nên không cần tối ưu gì cả, chỉ cần **đếm** những đường đang sai chiều.
- Làm sao biết đường nào sai chiều? Đi từ 0 **ra ngoài** (BFS/DFS trên đồ thị vô hướng). Khi bước từ `u` (gần 0 hơn) sang `v` (xa hơn), nếu con đường gốc là `u → v` thì nó đang chỉ **ra xa** 0, phải đảo. Nếu gốc là `v → u` thì đã đúng.
- Mẹo cài đặt: lưu mỗi đường hai lần trong danh sách kề, kèm cờ 1 nếu chiều lưu trùng chiều gốc, 0 nếu là chiều ngược. Khi duyệt từ 0 ra, cộng cờ là xong.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề; BFS hoặc DFS với mảng `seen`.
- Tính chất của cây: n đỉnh, n - 1 cạnh, đường đi duy nhất giữa hai đỉnh.
- Duyệt đồ thị cơ bản như trong [133. Clone Graph](#p0133) hoặc [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, đường `0→1, 1→3, 2→3, 4→0, 4→5`. Duyệt từ 0 ra ngoài, đánh dấu đường nào phải đảo:

```mermaid
flowchart TD
    C0(["0"]) -- "0→1: chỉ ra xa, đảo (+1)" --> C1["1"]
    C0 -- "4→0: đã hướng về 0" --> C4["4"]
    C1 -- "1→3: chỉ ra xa, đảo (+1)" --> C3["3"]
    C4 -- "4→5: chỉ ra xa, đảo (+1)" --> C5["5"]
    C3 -- "2→3: đã hướng về 0" --> C2["2"]
```

Tổng cộng 3 lần đảo. Quy tắc tại mỗi cạnh trong lúc duyệt:

```mermaid
flowchart LR
    U["Đang ở u, gặp hàng xóm v chưa thăm"] --> Q{"Đường gốc là u → v ?"}
    Q -- "Có (cờ 1)" --> F["Đếm +1 vì phải đảo"]
    Q -- "Không (cờ 0)" --> K["Giữ nguyên"]
    F --> P["Thăm v"]
    K --> P
```

### Các bước giải

1. Với mỗi đường `a → b`, thêm `(b, 1)` vào danh sách kề của `a` và `(a, 0)` vào của `b`.
2. BFS từ 0, đánh dấu đã thăm.
3. Khi đi từ `u` sang `v` chưa thăm, cộng cờ của cạnh đó vào kết quả.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách kề và hàng đợi.

### Sau bài này bạn nên biết

- **Cây có hướng cố định:** khi đồ thị vô hướng là cây, đặt một gốc sẽ định nghĩa rõ "cha" và "con" cho mọi cạnh, biến nhiều bài "tối thiểu" thành bài **đếm**.
- Mẹo **lưu cạnh hai chiều kèm cờ** cho phép duyệt như vô hướng nhưng vẫn nhớ chiều gốc.
- Ưu tiên BFS hoặc DFS lặp khi `n` lớn để tránh tràn ngăn xếp đệ quy.

### Bài nâng cao gợi ý

- [2858. Minimum Edge Reversals So Every Node Is Reachable](#p2858): hỏi cùng câu nhưng cho **mọi** gốc; dùng kỹ thuật đổi gốc (rerooting) từ đáp án của bài này.
- [1376. Time Needed to Inform All Employees](#p1376): duyệt cây từ gốc, cộng dồn trọng số dọc đường.
- [547. Number of Provinces](#p0547): luyện duyệt đồ thị vô hướng và đếm thành phần liên thông.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p1489"></a>1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree

**Độ khó:** Khó · **Tag:** Union-Find, Graph Theory, Sorting, Minimum Spanning Tree, Strongly Connected Component, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) · [Lời giải 4 ngôn ngữ](../../hard/1489-find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng liên thông có trọng số. Phân loại các cạnh (theo chỉ số): cạnh **thiết yếu** là cạnh có mặt trong mọi cây khung nhỏ nhất (MST); cạnh **bán thiết yếu** là cạnh có mặt trong ít nhất một MST nhưng không phải mọi MST.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi MST rồi đếm cạnh nào xuất hiện ở đâu. Số MST có thể bùng nổ theo cấp số mũ (ví dụ nhiều cạnh cùng trọng số), không khả thi.
- **Đổi câu hỏi "mọi MST" thành phép thử:** cạnh `e` có mặt trong **mọi** MST khi và chỉ khi **bỏ `e` đi** thì không còn cây khung nào nặng bằng trọng số tối ưu `best` (hoặc đồ thị mất liên thông). Một câu hỏi về "tất cả" được biến thành **một lần chạy Kruskal**.
- **Câu hỏi "ít nhất một MST" cũng thành phép thử:** cạnh `e` nằm trong một MST nào đó khi và chỉ khi **ép buộc chọn `e` trước**, rồi chạy Kruskal như thường, vẫn thu được tổng đúng bằng `best`. Lý do: Kruskal sau khi đã nối `e` cho ra cây khung nhẹ nhất **trong số các cây chứa `e`**; nếu cây đó nặng bằng `best` thì nó chính là một MST.
- Với số cạnh E ≤ 200, làm hai lần Kruskal cho mỗi cạnh tốn O(E²·α), quá đủ nhanh. Đây là ví dụ đẹp của tư duy "giới hạn nhỏ thì cho phép chạy lại thuật toán chuẩn với một thay đổi nhỏ" thay vì tìm cấu trúc lý thuyết phức tạp (có lời giải O(E log E) dựa trên cầu trong đồ thị nhóm cạnh cùng trọng số, nhưng khó cài hơn nhiều).
- Thứ tự sắp xếp cạnh theo trọng số chỉ cần làm **một lần** và dùng lại cho mọi lần chạy; chỉ Union-Find phải tạo mới.

### Kiến thức cần có trước

- Cây khung nhỏ nhất và thuật toán Kruskal.
- Union-Find (Disjoint Set Union) với nén đường đi.
- Sắp xếp chỉ số theo khóa (sắp mảng chỉ số thay vì sắp chính các cạnh, để giữ chỉ số gốc).

### Ý tưởng và sơ đồ

Mỗi cạnh trải qua tối đa hai phép thử:

```mermaid
flowchart TD
    S["best = Kruskal(không ràng buộc)"] --> E["Xét cạnh i"]
    E --> T1{"Kruskal bỏ cạnh i<br/>> best hoặc mất liên thông?"}
    T1 -- "Có" --> C(["Thiết yếu"])
    T1 -- "Không" --> T2{"Kruskal ép chọn cạnh i trước<br/>= best?"}
    T2 -- "Có" --> P(["Bán thiết yếu"])
    T2 -- "Không" --> N(["Không thuộc MST nào"])
```

Ví dụ nhỏ: 4 đỉnh, cạnh 0: (0–1, 2), cạnh 1: (1–2, 2), cạnh 2: (2–3, 7), cạnh 3: (0–2, 2). `best = 2 + 2 + 7 = 11`.

```mermaid
flowchart LR
    A["Bỏ cạnh 2 (2–3, 7)<br/>đỉnh 3 bị cô lập"] --> A2(["Cạnh 2 thiết yếu"])
    B["Bỏ cạnh 0<br/>vẫn có 1 + 3 + 2 = 11"] --> B2["Ép cạnh 0<br/>0 + 1 + 2 = 11"] --> B3(["Cạnh 0 bán thiết yếu"])
    D["Tam giác 0–1–2 toàn trọng số 2<br/>chọn 2 trong 3 cạnh đều được"] --> D2(["Cạnh 0, 1, 3 cùng là bán thiết yếu"])
```

### Các bước giải

1. Sắp xếp mảng chỉ số cạnh theo trọng số tăng dần.
2. Viết `mst(skip, force)`: tạo Union-Find mới; nếu có `force` thì nối hai đầu của nó và cộng trọng số; duyệt các cạnh đã sắp (trừ `skip` và `force`), nối nếu hai đầu khác thành phần; trả về tổng, hoặc vô cùng nếu dùng chưa đủ `n - 1` cạnh.
3. `best = mst(không, không)`.
4. Với mỗi cạnh `i` theo thứ tự chỉ số: nếu `mst(skip = i) > best` thì là thiết yếu; ngược lại nếu `mst(force = i) == best` thì là bán thiết yếu.
5. Trả về `[thiết yếu, bán thiết yếu]` (cả hai đã tăng dần theo chỉ số).

### Độ phức tạp

- **Thời gian:** O(E log E + E²·α(n)): một lần sắp xếp, rồi mỗi cạnh hai lần Kruskal gần tuyến tính.
- **Bộ nhớ:** O(n + E) cho Union-Find và mảng thứ tự.

### Sau bài này bạn nên biết

- Biến câu hỏi định tính ("có mặt trong mọi / một số lời giải tối ưu") thành **phép thử định lượng** bằng cách chạy lại thuật toán tối ưu với một ràng buộc thêm: cấm phần tử, hoặc ép chọn phần tử.
- Kruskal rất dễ "tùy biến": ép trước một cạnh, bỏ qua một cạnh, dừng sớm khi đủ `n - 1` cạnh.
- Thứ tự kiểm tra quan trọng: cạnh thiết yếu cũng thỏa phép thử "ép chọn", nên phải kiểm tra thiết yếu **trước** rồi mới xét bán thiết yếu.
- Nhớ xử lý trường hợp bỏ cạnh làm đồ thị **mất liên thông** (trả về vô cùng), đó là các cạnh cầu.

### Bài nâng cao gợi ý

- [1584. Min Cost to Connect All Points](#p1584): MST trên đồ thị đầy đủ, luyện Kruskal và Prim.
- [1192. Critical Connections in a Network](#p1192): tìm cầu bằng Tarjan, nền tảng cho lời giải nhanh hơn của bài này.
- [1579. Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579): Union-Find với hai loại người dùng và thứ tự ưu tiên cạnh.
- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh tạo chu trình.

### Bài liên quan (cùng tag)

- [1584. Min Cost to Connect All Points](#p1584) (Borůvka's Algorithm, Graph Theory, Kruskal's Algorithm, Minimum Spanning Tree, Prim's Algorithm, Union-Find)
- [1632. Rank Transform of a Matrix](#p1632) (Graph Theory, Sorting, Union-Find)
- [1697. Checking Existence of Edge Length Limited Paths](#p1697) (Graph Theory, Sorting, Union-Find)
- [2092. Find All People With Secret](#p2092) (Graph Theory, Sorting, Union-Find)
- [2421. Number of Good Paths](#p2421) (Graph Theory, Sorting, Union-Find)
- [3600. Maximize Spanning Tree Stability with Upgrades](#p3600) (Graph Theory, Minimum Spanning Tree, Union-Find)

---

## <a id="p1514"></a>1514. Path with Maximum Probability

**Độ khó:** Trung bình · **Tag:** Array, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/path-with-maximum-probability/) · [Lời giải 4 ngôn ngữ](../../medium/1514-path-with-maximum-probability/)

### Bài toán hỏi gì

Cho đồ thị vô hướng, mỗi cạnh có một xác suất đi qua thành công. Xác suất của một đường đi là tích xác suất các cạnh trên nó. Tìm xác suất lớn nhất để đi từ đỉnh xuất phát tới đỉnh đích, hoặc 0 nếu không có đường.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi đơn giữa hai đỉnh: số đường tăng theo hàm mũ.
- **Nhận ra bài toán quen:** "tìm đường tốt nhất trên đồ thị có trọng số" là **đường đi ngắn nhất** trá hình. Chỉ khác ở chỗ ta **nhân** thay vì cộng và **lấy max** thay vì min.
- **Câu hỏi then chốt: Dijkstra còn đúng không?** Dijkstra đúng khi đi thêm cạnh **không bao giờ làm đường tốt lên** (trọng số không âm). Ở đây nhân với `p ∈ [0, 1]` thì xác suất chỉ giảm hoặc giữ nguyên. Vậy tính chất tham lam vẫn giữ: đỉnh có xác suất lớn nhất trong hàng đợi đã là tối ưu, không đường nào khác vượt được nó.
- **Cách chuyển chính thống:** đặt trọng số `w = −log(p) ≥ 0`, thì tích lớn nhất tương ứng tổng nhỏ nhất. Đó là Dijkstra nguyên bản. Trong code, nhân trực tiếp với **max-heap** gọn hơn và tránh sai số logarithm.
- **Bellman-Ford** cũng chạy được (O(V·E)), nhưng Dijkstra nhanh hơn nhiều với đồ thị thưa.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- Hàng đợi ưu tiên (heap); trong JS/TS phải tự cài đặt.
- Thuật toán Dijkstra (xem [743. Network Delay Time](#p0743)).

### Ý tưởng và sơ đồ

Đồ thị ví dụ: cạnh `0–1` (0.5), `1–2` (0.5), `0–2` (0.2), tìm từ 0 tới 2:

```mermaid
flowchart LR
    N0(("0")) -- "0.5" --- N1(("1"))
    N1 -- "0.5" --- N2(("2"))
    N0 -- "0.2" --- N2
```

Diễn biến Dijkstra với max-heap:

```mermaid
flowchart TD
    A["Lấy (1.0, 0)<br/>best[1] = 0.5, best[2] = 0.2"] --> B["Lấy (0.5, 1)<br/>qua 2: 0.5 · 0.5 = 0.25 > 0.2<br/>cập nhật best[2] = 0.25"]
    B --> C["Lấy (0.25, 2)<br/>là đích"]
    C --> R(["Đáp án 0.25"])
    B -.-> D["Mục cũ (0.2, 2) còn trong heap<br/>bị bỏ qua nếu lấy ra sau"]
```

Đường trực tiếp `0 → 2` (0.2) kém hơn đường vòng `0 → 1 → 2` (0.25): vì thế không thể chỉ nhìn cạnh trực tiếp.

### Các bước giải

1. Dựng danh sách kề cho cả hai chiều của mỗi cạnh.
2. `best[start] = 1`, các đỉnh khác 0; đẩy `(1, start)` vào max-heap.
3. Lấy phần tử lớn nhất `(prob, u)`. Nếu `u` là đích thì trả về `prob`. Nếu `prob < best[u]` thì đây là mục cũ, bỏ qua.
4. Với mỗi láng giềng `v` qua cạnh xác suất `p`: nếu `prob · p > best[v]`, cập nhật và đẩy vào heap.
5. Heap rỗng mà chưa tới đích thì trả về 0.

### Độ phức tạp

- **Thời gian:** O((V + E) log E), mỗi lần cập nhật là một thao tác heap.
- **Bộ nhớ:** O(V + E) cho đồ thị và heap.

### Sau bài này bạn nên biết

- Nhận diện **đường đi ngắn nhất trá hình**: "tốt nhất" theo tích, theo max, theo min của cạnh... rồi kiểm tra điều kiện để Dijkstra đúng (đi thêm cạnh không làm đường tốt hơn).
- Mẹo **log biến tích thành tổng**, hữu ích cả khi chứng minh.
- **Lazy deletion**: không xoá mục cũ khỏi heap mà bỏ qua khi lấy ra.
- Có thể **dừng sớm** khi lấy đỉnh đích ra khỏi heap.
- Đồ thị vô hướng: nhớ thêm cạnh cả hai chiều; xử lý trường hợp không liên thông.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra nguyên bản trên đồ thị có hướng.
- [1631. Path With Minimum Effort](#p1631): chi phí đường đi là max của cạnh thay vì tổng, vẫn dùng Dijkstra.
- [787. Cheapest Flights Within K Stops](#p0787): thêm giới hạn số bước, phải mở rộng trạng thái hoặc dùng Bellman-Ford.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kết hợp đếm số đường đi tối ưu.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p1519"></a>1519. Number of Nodes in the Sub-Tree With the Same Label

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Counting, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/) · [Lời giải 4 ngôn ngữ](../../medium/1519-number-of-nodes-in-the-sub-tree-with-the-same-label/)

### Bài toán hỏi gì

Cho một cây n đỉnh (gốc là đỉnh 0, cạnh vô hướng), mỗi đỉnh mang một chữ cái thường. Với từng đỉnh, đếm xem trong cây con của nó (tính cả chính nó) có bao nhiêu đỉnh mang cùng chữ cái với nó.

### Cách nghĩ

- **Ngây thơ:** với mỗi đỉnh, duyệt lại cả cây con để đếm. Trên một cây dạng đường thẳng, tổng công việc là 1 + 2 + ... + n = O(n²), quá chậm với n tới 10⁵.
- **Cải tiến kiểu "DP trên cây":** mỗi đỉnh trả về mảng đếm 26 chữ cái của cây con, cha cộng dồn mảng của các con. Đúng và O(26·n), nhưng tốn bộ nhớ và phải gộp mảng liên tục.
- **Câu hỏi mấu chốt:** trong DFS, những đỉnh nào được "xong việc" giữa lúc ta **vào** `v` và lúc ta **rời** `v`? Chính xác là các đỉnh của cây con `v`. Vậy chỉ cần **một** bộ đếm toàn cục `cnt[26]`, tăng khi rời một đỉnh. Hiệu `cnt[nhãn v]` lúc rời trừ lúc vào chính là số đỉnh cùng nhãn trong cây con.
- Đây là ý tưởng "chụp ảnh trước và sau": thay vì gom dữ liệu từ dưới lên, ta đo lượng thay đổi của một đại lượng toàn cục trong khoảng thời gian duyệt cây con.
- **Bẫy thực tế:** cây có thể là một đường dài 10⁵ đỉnh, đệ quy sâu như vậy dễ tràn ngăn xếp (nhất là Python). Ta dùng ngăn xếp tự quản lý, đẩy `v` để "vào" và `~v` để "rời".

### Kiến thức cần có trước

- Biểu diễn cây/đồ thị bằng danh sách kề, cạnh vô hướng phải thêm cả hai chiều.
- DFS và thứ tự vào/ra (thời điểm vào, thời điểm rời) của một đỉnh, xem [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) cho DFS cơ bản trên cây.
- Mẹo `~v` (bù bit) để mã hóa hai loại sự kiện trong cùng một ngăn xếp số nguyên.

### Ý tưởng và sơ đồ

Ví dụ cây: 0(a) có con 1(b) và 2(a); 1 có con 4(d), 5(c); 2 có con 3(e), 6(d). Nhìn đỉnh 0 và nhãn `a`:

```mermaid
flowchart TD
    N0["0: a"] --> N1["1: b"]
    N0 --> N2["2: a"]
    N1 --> N4["4: d"]
    N1 --> N5["5: c"]
    N2 --> N3["3: e"]
    N2 --> N6["6: d"]
```

Theo dõi bộ đếm `cnt[a]` theo thời gian duyệt:

```mermaid
sequenceDiagram
    participant D as DFS
    participant C as cnt[a]
    D->>C: vào 0, before[0] = 0
    D->>C: vào 2, before[2] = 0
    D->>C: rời 3, rời 6 (không phải a)
    D->>C: rời 2, cnt[a] = 1, ans[2] = 1 - 0 = 1
    D->>C: vào 1 ... rời 1 (không đổi cnt[a])
    D->>C: rời 0, cnt[a] = 2, ans[0] = 2 - 0 = 2
```

Mọi đỉnh nằm ngoài cây con của `v` hoặc đã xong trước khi vào `v`, hoặc chưa được rời khi ta rời `v`, nên không làm lệch hiệu số.

```mermaid
flowchart LR
    P["Lấy v khỏi ngăn xếp"] --> Q{"v >= 0?"}
    Q -- "Có: vào" --> A["before[v] = cnt[nhãn v]<br/>đẩy ~v, đẩy các con chưa thăm"]
    Q -- "Không: rời" --> B["v = ~v<br/>cnt[nhãn v] += 1<br/>ans[v] = cnt - before[v]"]
```

### Các bước giải

1. Dựng danh sách kề từ các cạnh (hai chiều).
2. Đẩy đỉnh 0 vào ngăn xếp. Lặp tới khi ngăn xếp rỗng:
   - Nếu lấy ra `v ≥ 0`: đánh dấu đã thăm, lưu `before[v]`, đẩy `~v`, rồi đẩy các đỉnh kề chưa thăm.
   - Nếu lấy ra số âm: `v = ~v`, tăng `cnt[nhãn v]`, gán `ans[v] = cnt[nhãn v] − before[v]`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh vào và rời đúng một lần, mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(n) cho danh sách kề, ngăn xếp và các mảng.

### Sau bài này bạn nên biết

- Mẫu **"hiệu trước/sau"**: đại lượng toàn cục đo lúc vào và lúc rời một đỉnh cho biết đóng góp của cả cây con, không cần gộp mảng.
- Cây cho dưới dạng cạnh vô hướng thì phải tự xác định cha/con bằng mảng `visited` (hoặc truyền cha).
- Với cây sâu, hãy chuyển DFS đệ quy sang ngăn xếp tường minh để tránh tràn ngăn xếp.
- Cùng ý tưởng mở rộng thành **thứ tự Euler**: cây con của `v` là một đoạn liên tiếp `[tin[v], tout[v]]`, giúp trả lời truy vấn cây con bằng mảng tiền tố hay cây Fenwick.

### Bài nâng cao gợi ý

- [1443. Minimum Time to Collect All Apples in a Tree](#p1443): cùng dạng cây cho bằng cạnh vô hướng, gộp thông tin từ cây con lên cha.
- [834. Sum of Distances in Tree](#p0834): DP trên cây hai lượt (từ dưới lên rồi từ trên xuống), bước tiếp theo tự nhiên.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): cây có nhãn chữ cái, kết hợp DFS với điều kiện trên nhãn.
- [2421. Number of Good Paths](#p2421): đếm đường đi theo nhãn/giá trị trên cây, khó hơn nhiều (DSU).

### Bài liên quan (cùng tag)

- [865. Smallest Subtree with all the Deepest Nodes](13-cay-nhi-phan.md#p0865) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](13-cay-nhi-phan.md#p1123) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [1443. Minimum Time to Collect All Apples in a Tree](#p1443) (Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Tree)
- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (DP on Trees, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [690. Employee Importance](#p0690) (Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p1559"></a>1559. Detect Cycles in 2D Grid

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/detect-cycles-in-2d-grid/) · [Lời giải 4 ngôn ngữ](../../medium/1559-detect-cycles-in-2d-grid/)

### Bài toán hỏi gì

Cho một lưới chữ cái, hỏi có tồn tại một **đường đi khép kín** dài ít nhất 4 ô, đi qua các ô kề cạnh có **cùng chữ cái**, và không bao giờ quay ngay lại ô vừa rời đi hay không.

### Cách nghĩ

- **Đổi góc nhìn sang đồ thị:** mỗi ô là một đỉnh, nối hai ô kề cạnh nếu chúng cùng chữ. Câu hỏi trở thành: **đồ thị vô hướng này có chu trình không?**
- **Điều kiện "ít nhất 4" là tự động:** trong lưới, chu trình ngắn nhất có thể là một khối 2 × 2, đã đủ 4 ô. Điều kiện "không quay lại ô vừa đi" chỉ để loại trường hợp đi tới rồi đi lui trên cùng một cạnh, vốn không phải chu trình thật.
- **Hai cách kinh điển:**
  - DFS nhớ ô cha: nếu gặp một ô đã thăm mà **không phải ô cha** thì có chu trình.
  - **Union-find:** thêm từng cạnh; nếu hai đầu cạnh **đã cùng một tập** thì giữa chúng đã có đường đi, cạnh mới khép đường đi đó thành chu trình.
- Union-find gọn hơn vì không cần đệ quy (lưới tới 500 × 500 có thể làm tràn ngăn xếp nếu DFS đệ quy). Mỗi cạnh chỉ cần xét một lần: từ mỗi ô chỉ nhìn sang **phải** và **xuống dưới**.

### Kiến thức cần có trước

- Duyệt lưới, đánh số ô `r * cols + c`.
- Cấu trúc **union-find** (disjoint set union) với nén đường đi.
- Ý tưởng "cạnh nối hai đỉnh đã liên thông tạo chu trình", như trong [684. Redundant Connection](#p0684).
- Đếm đảo trên lưới ([200. Number of Islands](#p0200)) để quen cách xem lưới như đồ thị.

### Ý tưởng và sơ đồ

Lấy lưới 2 × 2 toàn chữ `a`, đánh số ô 0, 1 (hàng trên), 2, 3 (hàng dưới). Thêm cạnh theo thứ tự duyệt:

```mermaid
flowchart TD
    S["Mỗi ô một tập: {0} {1} {2} {3}"] --> A["Ô 0, nhìn phải: cạnh 0-1<br/>khác tập, gộp: {0,1}"]
    A --> B["Ô 0, nhìn xuống: cạnh 0-2<br/>khác tập, gộp: {0,1,2}"]
    B --> C["Ô 1, nhìn xuống: cạnh 1-3<br/>khác tập, gộp: {0,1,2,3}"]
    C --> D["Ô 2, nhìn phải: cạnh 2-3<br/>CÙNG tập"]
    D --> R(["Có chu trình 0-1-3-2-0"])
```

Quyết định cho mỗi cặp ô kề:

```mermaid
flowchart LR
    P["Ô (r, c) và hàng xóm<br/>phải hoặc dưới"] --> Q1{"Cùng chữ?"}
    Q1 -- "Không" --> SKIP["Bỏ qua"]
    Q1 -- "Có" --> Q2{"find(a) == find(b)?"}
    Q2 -- "Có" --> YES(["Trả về true"])
    Q2 -- "Không" --> U["union(a, b)"]
```

### Các bước giải

1. Khởi tạo `parent[i] = i` cho mọi ô.
2. Duyệt mọi ô `(r, c)`; với hàng xóm bên phải và bên dưới (nếu còn trong lưới) có cùng chữ:
   - tìm gốc hai ô; nếu trùng, trả về `true`;
   - nếu khác, gộp hai tập.
3. Duyệt xong mà không gặp xung đột, trả về `false`.

### Độ phức tạp

- **Thời gian:** O(R·C·α(R·C)), gần như tuyến tính theo số ô.
- **Bộ nhớ:** O(R·C) cho mảng `parent`.

### Sau bài này bạn nên biết

- **Phát hiện chu trình trong đồ thị vô hướng** = union-find: cạnh nối hai đỉnh đã cùng tập là cạnh tạo chu trình.
- Khi duyệt lưới, chỉ nhìn **phải và xuống** để mỗi cạnh được xét đúng một lần; nếu xét cả bốn hướng với union-find, cạnh thứ hai chiều ngược sẽ báo nhầm chu trình.
- Với DFS, phải nhớ **ô cha** để không coi việc quay lại là chu trình; và nên viết DFS bằng ngăn xếp tường minh khi lưới lớn.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): cùng mẹo union-find để tìm cạnh tạo chu trình.
- [959. Regions Cut By Slashes](#p0959): union-find trên lưới được chia nhỏ, đếm vùng.
- [547. Number of Provinces](#p0547): đếm thành phần liên thông bằng union-find.
- [200. Number of Islands](#p0200): đặt nền cho việc xem lưới như một đồ thị.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1568"></a>1568. Minimum Number of Days to Disconnect Island

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix, Strongly Connected Component, Articulation Point · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/) · [Lời giải 4 ngôn ngữ](../../hard/1568-minimum-number-of-days-to-disconnect-island/)

### Bài toán hỏi gì

Cho một lưới 0/1 (1 là đất). Mỗi ngày được biến một ô đất thành nước. Hỏi cần ít nhất bao nhiêu ngày để lưới **không còn đúng một hòn đảo** (không còn đảo nào hoặc có từ hai đảo trở lên đều được tính).

### Cách nghĩ

- **Ngây thơ:** thử xóa mọi tập ô đất, tăng dần kích thước. Bùng nổ tổ hợp, không khả thi.
- **Câu hỏi mở khóa: đáp án lớn nhất là bao nhiêu?** Hãy nhìn một ô "góc" của đảo, chẳng hạn ô cao nhất trong cột đất trái nhất. Ô đó không có hàng xóm đất ở bên trái và bên trên, nên có **tối đa 2 hàng xóm đất**. Xóa hai hàng xóm đó thì ô góc bị cô lập (hoặc đảo biến mất hẳn nếu nó quá nhỏ). Vậy **đáp án luôn ≤ 2**.
- Khi biết đáp án chỉ là 0, 1 hoặc 2, bài toán khó trở thành ba câu hỏi dễ:
  - **0 ngày:** lưới đã có 0 hoặc nhiều hơn 1 đảo chưa?
  - **1 ngày:** có ô nào mà xóa đi thì đảo tách ra (hoặc biến mất) không?
  - Nếu không, **2 ngày**.
- Câu hỏi "có ô nào xóa đi làm đồ thị mất liên thông" chính là tìm **điểm khớp (articulation point)**. Với lưới 30x30 có thể thử xóa từng ô rồi đếm đảo (O((mn)²) vẫn chạy được), nhưng **thuật toán Tarjan** trả lời trong một lần DFS O(mn) và là kỹ thuật đáng học.
- Trường hợp đặc biệt: đảo chỉ có **một ô** thì xóa nó là xong, đáp án 1, dù một ô không phải điểm khớp.

### Kiến thức cần có trước

- Duyệt lưới bằng DFS/BFS và đếm đảo ([200. Number of Islands](#p0200)).
- Mô hình hóa lưới thành đồ thị: mỗi ô đất là đỉnh, hai ô kề nhau là cạnh.
- Thuật toán Tarjan với `disc` (thời điểm khám phá) và `low` (thời điểm sớm nhất leo tới được), như trong [1192. Critical Connections in a Network](#p1192).

### Ý tưởng và sơ đồ

Cây quyết định của lời giải:

```mermaid
flowchart TD
    S["Đếm ô đất"] --> N{"Có ô đất nào?"}
    N -- "Không" --> Z0(["0"])
    N -- "Có" --> D["DFS Tarjan từ một ô đất"]
    D --> C{"DFS chạm hết mọi ô đất?"}
    C -- "Không, đã nhiều đảo" --> Z0b(["0"])
    C -- "Có, đúng một đảo" --> O{"Đảo chỉ có 1 ô?"}
    O -- "Có" --> Z1(["1"])
    O -- "Không" --> A{"Có điểm khớp?"}
    A -- "Có" --> Z1b(["1"])
    A -- "Không" --> Z2(["2"])
```

Điều kiện điểm khớp trong DFS: với đỉnh `u` không phải gốc và con `v` trên cây DFS, nếu `low[v] >= disc[u]` thì cả cây con của `v` không có cạnh ngược nào vượt lên trên `u`; xóa `u` sẽ cắt rời cây con đó. Gốc là điểm khớp khi có từ hai con trở lên.

```mermaid
flowchart LR
    L["Khối đất trái"] --- B["Ô cầu nối u"]
    B --- R["Khối đất phải"]
    B -. "low[v] >= disc[u]:<br/>khối phải không leo<br/>ngược qua u được" .-> R
```

Ví dụ: hai khối 2 cột nối nhau bằng một ô duy nhất, ô nối đó là điểm khớp nên đáp án là 1. Một hình vuông 3x3 đặc không có điểm khớp nên đáp án là 2 (xóa hai hàng xóm của một góc).

### Các bước giải

1. Đếm số ô đất; nếu bằng 0 thì trả về 0.
2. Chạy DFS Tarjan từ ô đất đầu tiên: gán `disc`, `low`, đánh dấu khi tìm thấy điểm khớp.
3. Nếu số ô DFS thăm được ít hơn tổng số ô đất, lưới đã có nhiều đảo: trả về 0.
4. Nếu chỉ có một ô đất: trả về 1.
5. Có điểm khớp thì trả về 1, ngược lại trả về 2.

### Độ phức tạp

- **Thời gian:** O(m·n), một lần DFS, mỗi ô xét 4 hàng xóm.
- **Bộ nhớ:** O(m·n) cho `disc`, `low` và ngăn xếp đệ quy (cẩn thận giới hạn đệ quy trong Python).

### Sau bài này bạn nên biết

- **Chặn trên đáp án** là một vũ khí mạnh: chứng minh được "đáp án ≤ 2" biến bài tối ưu hóa thành vài câu hỏi có/không.
- Điểm khớp (đỉnh cắt) và cầu (cạnh cắt) đều tìm bằng Tarjan với cùng cặp `disc`/`low`; khác nhau ở điều kiện `>=` (đỉnh) và `>` (cạnh).
- Cạm bẫy: gốc DFS cần điều kiện riêng (ít nhất hai con); đảo một ô và đảo hai ô cần kiểm tra cẩn thận (hai ô kề nhau cần 2 ngày).
- Khi giới hạn nhỏ, lời giải "thử xóa từng ô rồi đếm đảo" là phương án dự phòng an toàn.

### Bài nâng cao gợi ý

- [1192. Critical Connections in a Network](#p1192): tìm cầu bằng Tarjan, cùng kỹ thuật `low`.
- [200. Number of Islands](#p0200): nền tảng đếm thành phần liên thông trên lưới.
- [827. Making A Large Island](#p0827): bài ngược lại, thêm một ô đất để nối các đảo.
- [934. Shortest Bridge](#p0934): hai đảo, tìm số ô ít nhất cần lấp để nối chúng.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p1579"></a>1579. Remove Max Number of Edges to Keep Graph Fully Traversable

**Độ khó:** Khó · **Tag:** Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/) · [Lời giải 4 ngôn ngữ](../../hard/1579-remove-max-number-of-edges-to-keep-graph-fully-traversable/)

### Bài toán hỏi gì

Một đồ thị vô hướng có ba loại cạnh: loại 1 chỉ Alice đi được, loại 2 chỉ Bob đi được, loại 3 cả hai cùng đi được. Hãy xóa nhiều cạnh nhất có thể mà mỗi người vẫn đi tới được mọi đỉnh; nếu ngay từ đầu một trong hai người đã không đi hết được đồ thị thì trả về `-1`.

### Cách nghĩ

- **Đảo câu hỏi:** "xóa nhiều nhất" tương đương "giữ lại ít nhất". Mỗi người cần một **cây khung** trên các cạnh mình được dùng, tức đúng `n - 1` cạnh có ích. Cạnh nào không giúp nối thêm hai thành phần thì xóa được.
- **Ngây thơ:** thử các tập cạnh để giữ, số tập là 2^E, bất khả.
- **Quan sát then chốt:** một cạnh loại 3 có thể đóng góp cho **cả hai** cây khung cùng lúc, còn cạnh riêng chỉ góp cho một cây. Vậy nếu một cạnh chung nối được hai thành phần (của Alice hoặc của Bob), lấy nó không bao giờ tệ hơn lấy cạnh riêng: nó có thể thay cho tối đa hai cạnh riêng.
- Đây chính là **Kruskal** khi mọi cạnh "cùng trọng số" nhưng ta ưu tiên cạnh chung trước. Kruskal cần một công cụ trả lời nhanh "hai đỉnh đã cùng thành phần chưa?", đó là **Union-Find (DSU)**.
- Dùng **hai** DSU độc lập, một của Alice và một của Bob. Cạnh chung được hợp ở cả hai; được tính là "giữ" nếu ít nhất một phép hợp thành công. Sau đó mới đến cạnh riêng.
- Cuối cùng, nếu một DSU còn hơn một thành phần thì người đó không đi hết được đồ thị → `-1`.

### Kiến thức cần có trước

- Union-Find với nén đường đi: `find`, `union`, đếm số thành phần ([547. Number of Provinces](#p0547), [684. Redundant Connection](#p0684)).
- Cây khung: đồ thị liên thông `n` đỉnh cần đúng `n - 1` cạnh để liên thông.
- Ý tưởng của thuật toán Kruskal: xét cạnh theo thứ tự ưu tiên, giữ cạnh nối hai thành phần khác nhau.

### Ý tưởng và sơ đồ

Thứ tự xử lý quyết định tất cả: cạnh chung đi trước, cạnh riêng lấp chỗ trống sau.

```mermaid
flowchart TD
    S["Hai DSU: Alice, Bob<br/>mỗi DSU có n thành phần"] --> P1["Lượt 1: mọi cạnh loại 3"]
    P1 --> Q1{"Hợp được ở Alice<br/>hoặc ở Bob?"}
    Q1 -- "Có" --> K1["giữ cạnh, used++"]
    Q1 -- "Không" --> D1["cạnh thừa, xóa được"]
    K1 --> P2["Lượt 2: cạnh loại 1 vào DSU Alice<br/>cạnh loại 2 vào DSU Bob"]
    D1 --> P2
    P2 --> Q2{"Cả hai DSU còn<br/>đúng 1 thành phần?"}
    Q2 -- "Có" --> R1(["Trả về E - used"])
    Q2 -- "Không" --> R2(["Trả về -1"])
```

Ví dụ `n = 4`, cạnh: `(3,1,2) (3,2,3) (1,1,3) (1,2,4) (1,1,2) (2,3,4)`:

```mermaid
flowchart LR
    A["(3,1,2): hợp cả hai<br/>giữ"] --> B["(3,2,3): hợp cả hai<br/>giữ"]
    B --> C["(1,1,3): Alice đã nối 1-3<br/>xóa"]
    C --> D["(1,2,4): Alice nối thêm 4<br/>giữ"]
    D --> E["(1,1,2): thừa<br/>xóa"]
    E --> F["(2,3,4): Bob nối thêm 4<br/>giữ"]
    F --> G(["giữ 4, xóa 6 - 4 = 2"])
```

Để ý cạnh chung `(3,2,3)` được tính một lần dù giúp cả hai người: đó chính là lợi thế của việc ưu tiên cạnh chung.

### Các bước giải

1. Tạo DSU cho Alice và DSU cho Bob, mỗi cái `n` thành phần; `used = 0`.
2. Duyệt các cạnh loại 3: hợp ở cả hai DSU (gọi cả hai, đừng dừng sớm); nếu một trong hai phép hợp thành công thì `used++`.
3. Duyệt các cạnh loại 1 (hợp ở Alice) và loại 2 (hợp ở Bob); mỗi lần hợp thành công thì `used++`.
4. Nếu một DSU còn nhiều hơn một thành phần, trả về `-1`.
5. Ngược lại trả về `E - used`.

### Độ phức tạp

- **Thời gian:** O(E · α(n)), mỗi cạnh vài thao tác DSU gần như hằng số.
- **Bộ nhớ:** O(n) cho hai mảng cha.

### Sau bài này bạn nên biết

- "Xóa nhiều nhất mà vẫn liên thông" = "giữ một cây khung"; câu hỏi chuyển thành chọn cạnh, và DSU là công cụ chuẩn.
- **Thứ tự tham lam** quan trọng: tài nguyên dùng chung (cạnh loại 3) phải được ưu tiên vì nó phục vụ nhiều mục tiêu cùng lúc.
- Bẫy hay gặp: viết `alice.union(u, v) || bob.union(u, v)` sẽ **đoản mạch**, bỏ qua phép hợp của Bob. Phải gọi cả hai rồi mới OR kết quả.
- Đếm thành phần ngay trong DSU (giảm mỗi lần hợp thành công) giúp kiểm tra liên thông ở cuối trong O(1).

### Bài nâng cao gợi ý

- [1584. Min Cost to Connect All Points](#p1584): cây khung nhỏ nhất thực sự có trọng số, dùng Prim hoặc Kruskal.
- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489): phân tích vai trò từng cạnh trong cây khung nhỏ nhất, dùng Kruskal nhiều lần.
- [1319. Number of Operations to Make Network Connected](#p1319): đếm cạnh thừa và số thành phần bằng DSU.
- [684. Redundant Connection](#p0684): tìm cạnh làm xuất hiện chu trình, bài DSU nhập môn.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Graph Theory, Union-Find)

---

## <a id="p1584"></a>1584. Min Cost to Connect All Points

**Độ khó:** Trung bình · **Tag:** Array, Union-Find, Graph Theory, Minimum Spanning Tree, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/min-cost-to-connect-all-points/) · [Lời giải 4 ngôn ngữ](../../medium/1584-min-cost-to-connect-all-points/)

### Bài toán hỏi gì

Cho các điểm trên mặt phẳng, nối hai điểm tốn chi phí bằng khoảng cách Manhattan giữa chúng. Hãy nối sao cho mọi điểm đi tới được nhau với tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Nhận dạng:** "nối tất cả, tổng chi phí nhỏ nhất" là bài **cây khung nhỏ nhất (MST)**. Kết quả tối ưu không bao giờ có chu trình (bỏ cạnh đắt nhất trên chu trình vẫn liên thông và rẻ hơn), nên đó là một cây `n - 1` cạnh.
- **Đồ thị đầy đủ:** mọi cặp điểm đều là một cạnh, khoảng `n²/2` cạnh. Đồ thị **dày** như vậy làm thay đổi lựa chọn thuật toán.
- **Kruskal** phải sinh và sắp xếp toàn bộ O(n²) cạnh: O(n² log n) thời gian và O(n²) bộ nhớ. Chạy được với n = 1000, nhưng nặng.
- **Prim với heap** cũng đẩy O(n²) cạnh vào heap.
- **Prim dạng mảng:** giữ `dist[v]` = cạnh rẻ nhất nối `v` với cây hiện tại. Mỗi vòng, chọn điểm ngoài cây có `dist` nhỏ nhất (quét O(n)), thêm vào cây, rồi cập nhật `dist` của các điểm còn lại bằng khoảng cách tới điểm mới (O(n)). Tổng O(n²), bộ nhớ O(n), và ta **không cần lưu cạnh nào**: khoảng cách tính ngay khi cần.
- Với đồ thị có Θ(n²) cạnh thì O(n²) là tối ưu, vì mọi thuật toán đều phải nhìn mỗi cạnh ít nhất một lần.

### Kiến thức cần có trước

- Khái niệm cây khung, tính chất lát cắt: cạnh rẻ nhất băng qua một lát cắt luôn thuộc một MST nào đó.
- Union-Find nếu muốn cài Kruskal ([684. Redundant Connection](#p0684), [1579. Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579)).
- Khoảng cách Manhattan `|x1 - x2| + |y1 - y2|`.

### Ý tưởng và sơ đồ

Một vòng của Prim dạng mảng:

```mermaid
flowchart TD
    S["dist[0] = 0, các dist khác = ∞<br/>chưa ai trong cây"] --> P["Chọn u ngoài cây<br/>có dist nhỏ nhất"]
    P --> A["Đưa u vào cây<br/>total += dist[u]"]
    A --> R["Với mỗi v ngoài cây:<br/>dist[v] = min(dist[v], manhattan(u, v))"]
    R --> Q{"Đã đủ n điểm?"}
    Q -- "Chưa" --> P
    Q -- "Rồi" --> E(["Trả về total"])
```

Với các điểm `A(0,0)`, `B(2,2)`, `C(3,10)`, `D(5,2)`, `E(7,0)`:

```mermaid
flowchart LR
    A["Lấy A, cost 0<br/>dist: B 4, C 13, D 7, E 7"] --> B["Lấy B, cost 4<br/>dist: C 9, D 3, E 7"]
    B --> D["Lấy D, cost 3<br/>dist: C 10 > 9 nên giữ 9, E 4"]
    D --> E["Lấy E, cost 4<br/>dist: C 9"]
    E --> C["Lấy C, cost 9"]
    C --> T(["total = 0 + 4 + 3 + 4 + 9 = 20"])
```

Mỗi bước chỉ "nhìn" các điểm ngoài cây và giữ cạnh rẻ nhất tới cây, đúng như tính chất lát cắt bảo đảm.

### Các bước giải

1. Khởi tạo `dist[0] = 0`, các `dist` khác vô cùng; mảng `inTree` toàn `false`; `total = 0`.
2. Lặp `n` lần: tìm `u` chưa trong cây có `dist[u]` nhỏ nhất; đánh dấu `inTree[u]`, cộng `dist[u]` vào `total`.
3. Với mọi `v` chưa trong cây, cập nhật `dist[v]` bằng khoảng cách Manhattan tới `u` nếu nhỏ hơn.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²), `n` vòng, mỗi vòng quét các điểm hai lần.
- **Bộ nhớ:** O(n) cho `dist` và `inTree`.

### Sau bài này bạn nên biết

- **Chọn thuật toán MST theo mật độ đồ thị:** đồ thị thưa → Kruskal (sắp cạnh + DSU) hoặc Prim với heap; đồ thị dày/đầy đủ → Prim dạng mảng O(n²).
- Không cần dựng danh sách cạnh khi trọng số tính được từ tọa độ; tính lúc cần để tiết kiệm bộ nhớ.
- Prim rất giống Dijkstra: khác ở chỗ `dist` là "cạnh rẻ nhất tới cây" chứ không phải "đường đi ngắn nhất từ nguồn".
- Tổng chi phí với tọa độ tới 10⁶ và 1000 điểm vẫn vừa số nguyên 32 bit, nhưng cần để ý khi giới hạn lớn hơn.

### Bài nâng cao gợi ý

- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489): hiểu sâu cạnh nào bắt buộc, cạnh nào có thể thuộc MST.
- [1579. Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579): Kruskal với hai DSU và thứ tự ưu tiên cạnh.
- [743. Network Delay Time](#p0743): Dijkstra, "anh em" của Prim, so sánh hai cách cập nhật `dist`.
- [1631. Path With Minimum Effort](#p1631): đường đi tối ưu trên lưới, giải được bằng Dijkstra hoặc DSU theo thứ tự cạnh.

### Bài liên quan (cùng tag)

- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489) (Borůvka's Algorithm, Graph Theory, Kruskal's Algorithm, Minimum Spanning Tree, Prim's Algorithm, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Graph Theory, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Graph Theory, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Graph Theory, Union-Find)
- [990. Satisfiability of Equality Equations](#p0990) (Array, Graph Theory, Union-Find)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Union-Find)

---

## <a id="p1591"></a>1591. Strange Printer II

**Độ khó:** Khó · **Tag:** Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/strange-printer-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1591-strange-printer-ii/)

### Bài toán hỏi gì

Một máy in kỳ lạ mỗi lần chỉ in được một hình chữ nhật đặc một màu, lớp sau đè lên lớp trước, và mỗi màu chỉ được dùng **đúng một lần**. Cho bức tranh cuối cùng dưới dạng lưới màu, hỏi máy có in ra được bức tranh đó hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự in các màu (tối đa 60 màu, tức 60! thứ tự). Không thể.
- **Thử in ngược:** nhìn bức tranh và hỏi "màu nào có thể là lớp in **cuối cùng**?". Đó là màu mà toàn bộ hình chữ nhật của nó vẫn còn nguyên trên tranh. Bóc lớp đó ra, lặp lại. Cách này đúng nhưng cần định nghĩa rõ "hình chữ nhật của một màu".
- **Quan sát then chốt 1:** nếu màu `a` được dùng, hình chữ nhật của nó phải phủ mọi ô có màu `a`. Chọn hình chữ nhật **nhỏ nhất** có thể, tức **khung bao** (bounding box) các ô màu `a`, là lựa chọn tốt nhất: hình lớn hơn chỉ đè thêm lên nhiều ô khác, sinh thêm ràng buộc chứ không gỡ được ràng buộc nào.
- **Quan sát then chốt 2:** trong khung bao của `a`, nếu có một ô mang màu `b ≠ a`, thì `b` chắc chắn được in **sau** `a` (nó đè lên `a`). Đó là một cạnh có hướng `a → b` nghĩa là "in `a` trước `b`".
- Vậy bài toán in ấn biến thành câu hỏi đồ thị quen thuộc: **các ràng buộc "trước, sau" này có mâu thuẫn không?** Mâu thuẫn chính là một **chu trình**. Không có chu trình thì sắp xếp tô pô cho ta một thứ tự in hợp lệ; có chu trình thì không thứ tự nào thỏa.
- Đây chính là bài [207. Course Schedule](#p0207) (lịch học có tiên quyết) khoác áo hình học: màu là môn học, "nằm trong khung bao" là quan hệ tiên quyết.

### Kiến thức cần có trước

- Duyệt lưới hai chiều, tính khung bao (min/max hàng, cột).
- Đồ thị có hướng, bậc vào (in-degree).
- Sắp xếp tô pô theo thuật toán Kahn và cách dùng nó để phát hiện chu trình ([207. Course Schedule](#p0207), [210. Course Schedule II](#p0210)).

### Ý tưởng và sơ đồ

Ví dụ lưới:

```
1 1 1 1
1 1 3 3
1 1 3 4
5 5 1 4
```

Khung bao của màu 1 là cả lưới, nên mọi màu khác đều nằm trong đó: `1 → 3`, `1 → 4`, `1 → 5`. Khung bao của màu 3 (hàng 1..2, cột 2..3) chứa một ô màu 4: `3 → 4`. Màu 4 và 5 có khung bao chỉ chứa chính chúng.

```mermaid
flowchart LR
    C1["Màu 1<br/>khung: cả lưới"] --> C3["Màu 3"]
    C1 --> C4["Màu 4"]
    C1 --> C5["Màu 5"]
    C3 --> C4
```

Đồ thị không có chu trình, thứ tự in hợp lệ là 1, 5, 3, 4. Ngược lại, với lưới `[[1,2],[2,1]]`, khung bao của cả hai màu đều là toàn lưới nên có `1 → 2` và `2 → 1`: chu trình, không in được.

Thuật toán Kahn kiểm tra chu trình như sau:

```mermaid
flowchart TD
    A["Đưa mọi màu có bậc vào 0 vào hàng đợi"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Chưa" --> P["Lấy màu a, đếm done += 1"]
    P --> D["Với mỗi cạnh a → b: giảm bậc vào của b<br/>nếu về 0 thì đưa b vào hàng đợi"]
    D --> Q
    Q -- "Rồi" --> R{"done == số màu?"}
    R -- "Đúng" --> T(["In được"])
    R -- "Sai" --> F(["Có chu trình: không in được"])
```

### Các bước giải

1. Duyệt lưới, với mỗi màu ghi lại hàng nhỏ nhất, cột nhỏ nhất, hàng lớn nhất, cột lớn nhất.
2. Với mỗi màu `a`, quét mọi ô trong khung bao; gặp màu `b ≠ a` chưa có cạnh thì thêm cạnh `a → b` và tăng bậc vào của `b`.
3. Chạy Kahn: lấy dần các màu có bậc vào 0, gỡ cạnh đi ra của chúng.
4. Nếu lấy được hết các màu thì trả về `true`, ngược lại `false`.

### Độ phức tạp

- **Thời gian:** O(C · m · n) với C ≤ 60 là số màu, vì mỗi khung bao quét tối đa cả lưới; phần sắp xếp tô pô chỉ O(C²).
- **Bộ nhớ:** O(C²) cho tập cạnh.

### Sau bài này bạn nên biết

- Mẫu **"ràng buộc trước, sau → đồ thị có hướng → kiểm tra chu trình"**: rất nhiều bài trông như hình học, lập lịch hay chuỗi ký tự thực chất là sắp xếp tô pô.
- Khi được tự chọn một đối tượng (ở đây là hình chữ nhật), hãy chọn phương án **ít ràng buộc nhất** (khung bao nhỏ nhất); điều này giúp chứng minh "nếu có lời giải thì lời giải dạng này cũng đúng".
- Nhớ khử cạnh trùng (dùng tập hợp) để bậc vào không bị đếm lặp, nếu không Kahn sẽ cho kết quả sai.
- Tư duy "in ngược, bóc lớp cuối cùng" và tư duy "sắp xếp tô pô" là hai mặt của cùng một ý.

### Bài nâng cao gợi ý

- [664. Strange Printer](10-quy-hoach-dong.md#p0664): máy in tương tự nhưng trên một dòng và hỏi số lần in ít nhất; giải bằng quy hoạch động khoảng.
- [207. Course Schedule](#p0207): bài gốc về phát hiện chu trình bằng sắp xếp tô pô.
- [210. Course Schedule II](#p0210): không chỉ kiểm tra mà còn trả về một thứ tự hợp lệ.
- [1203. Sort Items by Groups Respecting Dependencies](#p1203): sắp xếp tô pô hai tầng (trong nhóm và giữa các nhóm).

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Directed Acyclic Graph, Graph Theory, Matrix, Topological Sort)
- [2392. Build a Matrix With Conditions](#p2392) (Array, Directed Acyclic Graph, Graph Theory, Matrix, Topological Sort)
- [851. Loud and Rich](#p0851) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Matrix, Topological Sort)
- [1728. Cat and Mouse II](#p1728) (Array, Graph Theory, Matrix, Topological Sort)
- [2050. Parallel Courses III](#p2050) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)

---

## <a id="p1615"></a>1615. Maximal Network Rank

**Độ khó:** Trung bình · **Tag:** Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximal-network-rank/) · [Lời giải 4 ngôn ngữ](../../medium/1615-maximal-network-rank/)

### Bài toán hỏi gì

Có `n` thành phố nối với nhau bằng các con đường hai chiều. "Hạng" của một cặp hai thành phố khác nhau là số con đường chạm vào ít nhất một trong hai thành phố (đường nối thẳng hai thành phố đó chỉ tính một lần). Tìm hạng lớn nhất trong mọi cặp.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp `(i, j)`, duyệt toàn bộ danh sách đường để đếm: O(n² · m), với m có thể tới khoảng n²/2 thì quá chậm.
- **Phân tích công thức:** số đường chạm `i` là **bậc** `deg[i]`; tương tự cho `j`. Cộng lại thì mọi đường được đếm đúng một lần, **trừ** đường nối thẳng `i` với `j` bị đếm hai lần. Vậy hạng = `deg[i] + deg[j] - (1 nếu i, j kề nhau, ngược lại 0)`.
- Như vậy chỉ cần **bậc** của từng đỉnh và một cách tra **"i và j có kề nhau không?"** trong O(1): ma trận kề hoặc tập hợp các cặp.
- Với n nhỏ (vài trăm), thử mọi cặp O(n²) là đủ nhanh và rõ ràng nhất. (Có cách O(n + m) bằng cách chỉ xét các đỉnh có bậc lớn nhất và nhì, nhưng phức tạp hơn và dễ sai.)
- Cặp tốt nhất **không cần** nằm trong cùng thành phần liên thông, cũng không cần kề nhau.

### Kiến thức cần có trước

- Đồ thị vô hướng, bậc của đỉnh.
- Biểu diễn đồ thị bằng ma trận kề.

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, các đường `0-1, 0-3, 1-2, 1-3`. Bậc: `deg = [2, 3, 1, 2]`.

```mermaid
flowchart LR
    C0["0 (bậc 2)"] --- C1["1 (bậc 3)"]
    C0 --- C3["3 (bậc 2)"]
    C1 --- C2["2 (bậc 1)"]
    C1 --- C3
```

Cặp `(0, 1)`: `2 + 3 - 1 = 4` (đường `0-1` bị đếm hai lần nên trừ 1). Cặp `(1, 3)` cũng cho 4. Không cặp nào hơn, đáp án là 4.

```mermaid
flowchart TD
    P["Cặp (i, j), i < j"] --> S["rank = deg[i] + deg[j]"]
    S --> Q{"i và j kề nhau?"}
    Q -- "Có" --> M["rank -= 1"]
    Q -- "Không" --> K["Giữ nguyên"]
    M --> B["best = max(best, rank)"]
    K --> B
```

### Các bước giải

1. Duyệt danh sách đường: tăng bậc hai đầu mút và đánh dấu `connected[a][b] = connected[b][a] = true`.
2. Với mọi cặp `i < j`, tính `deg[i] + deg[j] - connected[i][j]`.
3. Trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n² + m): xây bậc và ma trận O(m), thử mọi cặp O(n²).
- **Bộ nhớ:** O(n²) cho ma trận kề.

### Sau bài này bạn nên biết

- **Nguyên lý bù trừ** (inclusion–exclusion) trong đếm: `|A ∪ B| = |A| + |B| - |A ∩ B|`; ở đây phần giao là đường nối thẳng hai đỉnh.
- **Bậc của đỉnh** là thông tin rẻ nhưng trả lời được nhiều câu hỏi về đồ thị.
- Chọn cấu trúc dữ liệu theo câu hỏi cần trả lời: cần tra "có cạnh không" trong O(1) thì dùng ma trận kề hoặc tập hợp.

### Bài nâng cao gợi ý

- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): suy ra đáp án chỉ từ bậc vào và bậc ra.
- [1791. Find Center of Star Graph](01-mang-va-bang-bam.md#p1791): nhận diện đỉnh trung tâm dựa vào bậc.
- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): đáp án là các đỉnh có bậc vào bằng 0, một ứng dụng khác của bậc.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Graph Theory)
- [207. Course Schedule](#p0207) (Graph Theory)
- [210. Course Schedule II](#p0210) (Graph Theory)
- [310. Minimum Height Trees](#p0310) (Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Graph Theory)

---

## <a id="p1617"></a>1617. Count Subtrees With Max Distance Between Cities

**Độ khó:** Khó · **Tag:** Dynamic Programming, Bit Manipulation, Tree, Enumeration, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/) · [Lời giải 4 ngôn ngữ](../../hard/1617-count-subtrees-with-max-distance-between-cities/)

### Bài toán hỏi gì

Có `n` thành phố (đánh số từ 1) nối thành một cây. Một "cây con" ở đây là một tập thành phố liên thông khi chỉ dùng các đường nối giữa chính các thành phố trong tập. Với mỗi `d` từ 1 tới `n - 1`, đếm số cây con mà khoảng cách lớn nhất giữa hai thành phố trong đó (đường kính) đúng bằng `d`.

### Cách nghĩ

- **Đọc giới hạn trước:** `n ≤ 15`. Đây là tín hiệu mạnh: 2¹⁵ = 32768 tập con, đủ nhỏ để **liệt kê mọi tập con bằng bitmask**. Câu hỏi còn lại là làm sao kiểm tra mỗi tập thật rẻ.
- **Kiểm tra liên thông không cần BFS:** trong một cây, k đỉnh bất kỳ tạo thành một rừng (không có chu trình). Rừng k đỉnh liên thông **khi và chỉ khi** có đúng `k - 1` cạnh. Vậy chỉ cần đếm số cạnh có cả hai đầu nằm trong tập.
- **Khoảng cách không đổi:** trong cây, đường đi giữa hai đỉnh là **duy nhất**. Nếu tập con liên thông thì đường đi đó nằm trọn trong tập, nên khoảng cách trong cây con bằng khoảng cách trong cây gốc. Ta tính trước **khoảng cách mọi cặp** một lần (Floyd–Warshall hoặc BFS từ mỗi đỉnh), rồi đường kính của tập là `max dist[a][b]` trên các cặp trong tập.
- Tổng chi phí khoảng 2ⁿ · n² ≈ 7 triệu phép, rất thoải mái.
- Có lời giải DP trên cây nhanh hơn (đếm theo đường kính, hoặc cố định hai đầu mút đường kính), nhưng với n = 15 thì liệt kê là lựa chọn đơn giản và ít lỗi nhất.

### Kiến thức cần có trước

- Biểu diễn tập con bằng bitmask và liệt kê tập con ([78. Subsets](09-quay-lui.md#p0078)).
- Tính chất của cây: k đỉnh, k - 1 cạnh, đường đi duy nhất.
- Floyd–Warshall hoặc BFS để tính khoảng cách mọi cặp.

### Ý tưởng và sơ đồ

Quy trình cho mỗi bitmask:

```mermaid
flowchart TD
    M["mask từ 1 tới 2^n - 1"] --> K{"Số đỉnh k ≥ 2?"}
    K -- "Không" --> SKIP["Bỏ qua"]
    K -- "Có" --> E["Đếm cạnh có<br/>cả hai đầu trong mask"]
    E --> C{"Số cạnh = k - 1?"}
    C -- "Không" --> SKIP
    C -- "Có" --> D["d = max dist[a][b]<br/>với a, b trong mask"]
    D --> A["ans[d - 1] += 1"]
```

Ví dụ cây `1-2, 2-3, 2-4` (đỉnh 2 ở giữa):

```mermaid
flowchart LR
    N1["1"] --- N2["2"]
    N2 --- N3["3"]
    N2 --- N4["4"]
```

- Tập `{1, 2}`, `{2, 3}`, `{2, 4}`: liên thông, đường kính 1 → 3 tập.
- Tập `{1, 2, 3}`, `{1, 2, 4}`, `{2, 3, 4}`, `{1, 2, 3, 4}`: đường kính 2 → 4 tập.
- Tập `{1, 3}`: 2 đỉnh nhưng 0 cạnh → không liên thông, bỏ qua.

Kết quả `[3, 4, 0]`.

### Các bước giải

1. Khởi tạo ma trận khoảng cách (0 trên đường chéo, 1 cho mỗi cạnh, "vô cùng" cho phần còn lại) và chạy Floyd–Warshall.
2. Với mỗi `mask` có ít nhất hai bit: đếm số cạnh nằm trong mask; nếu khác `k - 1` thì bỏ qua.
3. Ngược lại, tính đường kính là khoảng cách lớn nhất giữa hai đỉnh trong mask và tăng `ans[d - 1]`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n²) cho phần liệt kê, cộng O(n³) cho Floyd–Warshall.
- **Bộ nhớ:** O(n²) cho ma trận khoảng cách.

### Sau bài này bạn nên biết

- **Giới hạn nhỏ (n ≤ 15–20) gợi ý bitmask:** liệt kê 2ⁿ tập con là hoàn toàn khả thi.
- **Rừng liên thông ⇔ số cạnh = số đỉnh - 1**: một cách kiểm tra liên thông rất rẻ, chỉ đúng khi biết chắc không có chu trình (tập con của cây).
- **Tính trước những gì không phụ thuộc vào tập con** (ở đây là khoảng cách) để mỗi lần kiểm tra thật nhẹ.
- Nhớ đánh số đỉnh từ 1 trong đề, chuyển sang 0 khi dùng bit.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543): tính đường kính của một cây bằng DFS, nền tảng cho cách tiếp cận DP trên cây.
- [310. Minimum Height Trees](#p0310): một bài khác dựa trên đường kính và tâm của cây.
- [847. Shortest Path Visiting All Nodes](#p0847): kết hợp bitmask với BFS trên đồ thị nhỏ.
- [78. Subsets](09-quay-lui.md#p0078): kỹ năng liệt kê tập con bằng bitmask dùng trực tiếp ở đây.

### Bài liên quan (cùng tag)

- [3575. Maximum Good Subtree Score](13-cay-nhi-phan.md#p3575) (Bit Manipulation, Bitmask, Dynamic Programming, Tree)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1627"></a>1627. Graph Connectivity With Threshold

**Độ khó:** Khó · **Tag:** Array, Math, Union-Find, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/graph-connectivity-with-threshold/) · [Lời giải 4 ngôn ngữ](../../hard/1627-graph-connectivity-with-threshold/)

### Bài toán hỏi gì

Có `n` thành phố đánh số từ 1 đến n. Hai thành phố có đường nối trực tiếp khi chúng có một ước chung **lớn hơn** ngưỡng `threshold`. Với mỗi truy vấn gồm hai thành phố, cho biết chúng có liên thông với nhau (trực tiếp hoặc qua các thành phố khác) hay không.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp `(x, y)`, tính `gcd`, nếu lớn hơn ngưỡng thì nối. Có khoảng n²/2 = 5 × 10⁷ cặp với n = 10⁴, mỗi cặp một lần tính gcd: quá chậm, và số cạnh cũng quá nhiều để lưu.
- **Đảo góc nhìn:** thay vì hỏi "cặp nào có ước chung lớn?", hãy hỏi "với mỗi ước `z > threshold`, những thành phố nào chia hết cho `z`?". Đó là `z, 2z, 3z, ...`. Mọi cặp trong nhóm này đều có ước chung `z`, nên **cả nhóm nằm trong một thành phần liên thông**.
- **Không cần liệt kê cạnh:** để biết cả nhóm liên thông, chỉ cần nối `z` với từng bội của nó: một "ngôi sao" tâm `z`. Hơn nữa, nếu hai thành phố có ước chung `g > threshold` thì cả hai cùng là bội của `g` nên đã được nối qua `g`. Vậy các phép hợp này giữ **đúng** cấu trúc liên thông của đồ thị gốc.
- **Cấu trúc dữ liệu tự nhiên:** liên thông + hợp nhóm dần dần + nhiều truy vấn "cùng nhóm không?" là dấu hiệu của **Union-Find (DSU)**.
- **Chi phí:** với mỗi `z` có `n / z` bội, tổng `n/1 + n/2 + ... ` là chuỗi điều hòa, cỡ `n log n`. Đây chính là kiểu vòng lặp của sàng Eratosthenes.

### Kiến thức cần có trước

- Union-Find với nén đường đi.
- Ước chung lớn nhất, bội số và sàng Eratosthenes.
- Chuỗi điều hòa: 1 + 1/2 + ... + 1/n ≈ ln n.

### Ý tưởng và sơ đồ

Với `n = 6`, `threshold = 2`, chỉ các ước `z = 3, 4, 5, 6` được xét, và chỉ `z = 3` có bội khác chính nó trong phạm vi:

```mermaid
flowchart TD
    Z3["z = 3: bội 6 ≤ 6"] --> U3["hợp(3, 6)"]
    Z4["z = 4, 5, 6: bội nhỏ nhất<br/>8, 10, 12 đều > 6"] --> NO["không hợp gì"]
    U3 --> G["Các nhóm: {3, 6}, {1}, {2}, {4}, {5}"]
    NO --> G
    G --> R(["(1,4): false, (2,5): false, (3,6): true"])
```

Luồng tổng quát:

```mermaid
flowchart TD
    I["parent[i] = i cho 0..n"] --> L["z = threshold + 1"]
    L --> Q{"z ≤ n?"}
    Q -- "Có" --> U["Hợp z với 2z, 3z, ... ≤ n"]
    U --> NZ["z = z + 1"] --> Q
    Q -- "Không" --> A["Mỗi truy vấn (a, b):<br/>find(a) == find(b)?"]
```

### Các bước giải

1. Khởi tạo Union-Find trên `0..n`.
2. Với mỗi `z` từ `threshold + 1` đến `n`: với mỗi bội `m = 2z, 3z, ...` không vượt `n`, hợp `z` và `m`.
3. Với mỗi truy vấn `(a, b)`, trả về `find(a) == find(b)`.

Nếu `threshold = 0` thì `z = 1` nối mọi thành phố với nhau, đúng như mong đợi vì mọi cặp có ước chung 1 > 0.

### Độ phức tạp

- **Thời gian:** O(n log n · α(n) + q · α(n)), với α là hàm Ackermann ngược (gần như hằng số).
- **Bộ nhớ:** O(n) cho mảng cha, cộng O(q) cho kết quả.

### Sau bài này bạn nên biết

- Khi cạnh được định nghĩa qua **ước chung**, hãy duyệt theo **ước** rồi nối với các bội, thay vì duyệt mọi cặp.
- Không cần dựng đồ thị đầy đủ: chỉ cần các phép hợp giữ **cùng thành phần liên thông**, ví dụ hình sao quanh một đỉnh đại diện.
- Vòng lặp "với mỗi z, duyệt các bội của z" có tổng chi phí O(n log n) theo chuỗi điều hòa.
- Union-Find là công cụ chuẩn cho truy vấn liên thông ngoại tuyến (biết trước mọi cạnh).

### Bài nâng cao gợi ý

- [952. Largest Component Size by Common Factor](#p0952): cùng ý tưởng nối qua thừa số chung, nhưng giá trị lớn và cần phân tích thừa số nguyên tố.
- [1998. GCD Sort of an Array](05-toan-va-bit.md#p1998): Union-Find theo thừa số nguyên tố để biết phần tử nào được phép đổi chỗ.
- [547. Number of Provinces](#p0547): bài Union-Find cơ bản về thành phần liên thông.
- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes, cùng kiểu vòng lặp duyệt bội số.

### Bài liên quan (cùng tag)

- [952. Largest Component Size by Common Factor](#p0952) (Array, Math, Number Theory, Union-Find)
- [1998. GCD Sort of an Array](05-toan-va-bit.md#p1998) (Array, Math, Number Theory, Union-Find)
- [2709. Greatest Common Divisor Traversal](05-toan-va-bit.md#p2709) (Array, Math, Number Theory, Union-Find)
- [3378. Count Connected Components in LCM Graph](05-toan-va-bit.md#p3378) (Array, Math, Number Theory, Union-Find)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Math, Number Theory)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Math, Number Theory)

---

## <a id="p1631"></a>1631. Path With Minimum Effort

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/path-with-minimum-effort/) · [Lời giải 4 ngôn ngữ](../../medium/1631-path-with-minimum-effort/)

### Bài toán hỏi gì

Cho một lưới độ cao, đi từ ô góc trên trái tới ô góc dưới phải, mỗi bước sang một trong bốn ô kề cạnh. "Công sức" của một lộ trình là **bước chênh lệch độ cao lớn nhất** trên lộ trình đó. Tìm công sức nhỏ nhất có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi lộ trình rồi lấy lộ trình tốt nhất. Số đường đi trên lưới (được đi lùi, đi vòng) bùng nổ theo cấp số mũ, không khả thi.
- **Nhìn lưới như một đồ thị:** mỗi ô là một đỉnh, hai ô kề nhau nối bằng một cạnh có trọng số `|h[a] - h[b]|`. Bài toán thành "đường đi ngắn nhất", chỉ khác ở chỗ độ dài đường đi **không phải tổng** mà là **max** các cạnh (bài toán minimax, hay "bottleneck path").
- **Câu hỏi mở khóa:** Dijkstra có còn đúng khi đổi phép cộng thành phép max không? Dijkstra cần một điều duy nhất: nối thêm cạnh vào đường đi **không bao giờ làm chi phí giảm**. Với max, `max(chi_phí, w) ≥ chi_phí` luôn đúng. Vậy lần đầu ô đích được lấy ra khỏi hàng đợi ưu tiên, chi phí của nó đã tối ưu.
- **Hai con đường khác cũng đúng, đáng biết:**
  - *Tìm kiếm nhị phân trên đáp án:* "có đi được với công sức ≤ E không?" là câu hỏi đơn điệu (E lớn hơn thì càng dễ), mỗi lần kiểm tra bằng BFS/DFS chỉ đi qua cạnh có trọng số ≤ E.
  - *Union-Find kiểu Kruskal:* sắp xếp các cạnh tăng dần, lần lượt hợp nhất; cạnh làm hai góc lần đầu liên thông chính là đáp án.
- Lời giải trong repo chọn Dijkstra vì nó trực tiếp và chỉ cần một lượt.

### Kiến thức cần có trước

- Duyệt lưới bốn hướng bằng BFS/DFS, như [200. Number of Islands](#p0200).
- Thuật toán Dijkstra với hàng đợi ưu tiên (min-heap), như [743. Network Delay Time](#p0743).
- Kỹ thuật "bỏ qua phần tử cũ" (lazy deletion) khi một đỉnh được đẩy vào heap nhiều lần.

### Ý tưởng và sơ đồ

Mỗi ô giữ `best` là công sức nhỏ nhất đã biết để tới ô đó. Khi đi từ ô hiện tại sang ô kề, chi phí ứng viên là `max(công_sức_hiện_tại, |chênh lệch|)`; nếu nhỏ hơn `best` của ô kề thì cập nhật và đẩy vào heap.

```mermaid
flowchart TD
    P["Lấy (effort, ô) nhỏ nhất khỏi heap"] --> T{"Là ô đích?"}
    T -- "Có" --> R(["Trả về effort"])
    T -- "Không" --> S{"effort > best[ô]?"}
    S -- "Có, phần tử cũ" --> P
    S -- "Không" --> N["Với mỗi ô kề:<br/>cand = max(effort, |h kề - h ô|)"]
    N --> U{"cand < best[kề]?"}
    U -- "Có" --> PUSH["best[kề] = cand<br/>đẩy (cand, kề) vào heap"] --> P
    U -- "Không" --> P
```

Dò trên lưới `[[1, 2, 2], [3, 8, 2], [5, 3, 5]]`. Đường "đi thẳng xuống rồi sang phải" có các bước 2, 2, 2, 2 nên công sức là 2, dù tổng chênh lệch không nhỏ nhất. Đường đi qua ô 8 có bước nhảy 6, bị loại.

```mermaid
flowchart LR
    A["1"] -- "2" --> B["3"]
    B -- "2" --> C["5"]
    C -- "2" --> D["3"]
    D -- "2" --> E(["5 (đích)<br/>công sức = 2"])
    A -- "1" --> F["2"]
    F -- "6" --> G["8: bước nhảy 6<br/>không đáng đi"]
```

### Các bước giải

1. Khởi tạo `best` bằng vô cùng, `best[0][0] = 0`; đẩy `(0, ô gốc)` vào min-heap.
2. Lặp: lấy phần tử nhỏ nhất. Nếu là ô đích, trả về công sức của nó. Nếu công sức lớn hơn `best` của ô, bỏ qua.
3. Với mỗi ô kề hợp lệ, tính `cand = max(công_sức, |chênh lệch|)`; nếu `cand < best[kề]`, cập nhật và đẩy vào heap.

### Độ phức tạp

- **Thời gian:** O(R·C·log(R·C)), mỗi ô có tối đa 4 cạnh, mỗi lần đẩy/lấy heap tốn log.
- **Bộ nhớ:** O(R·C) cho mảng `best` và heap.

### Sau bài này bạn nên biết

- Dijkstra không chỉ dành cho "tổng trọng số": nó đúng với mọi cách gộp chi phí **không giảm** khi nối thêm cạnh (max, tổng của số không âm, tích của xác suất khi tìm max như [1514. Path with Maximum Probability](#p1514)).
- Bài toán dạng "tối thiểu hóa giá trị lớn nhất" thường có ba lời giải: Dijkstra biến thể, tìm kiếm nhị phân trên đáp án kèm BFS, hoặc Union-Find thêm cạnh theo thứ tự tăng dần.
- Đừng nhầm với quy hoạch động chỉ đi phải/xuống: ở đây được đi cả bốn hướng, đường tối ưu có thể vòng ngược.
- Khi dùng heap không hỗ trợ giảm khóa, hãy đẩy bản mới và bỏ qua bản cũ lúc lấy ra.

### Bài nâng cao gợi ý

- [778. Swim in Rising Water](#p0778): cùng mẫu minimax trên lưới, chi phí là độ cao lớn nhất của ô thay vì chênh lệch.
- [1514. Path with Maximum Probability](#p1514): Dijkstra với phép nhân xác suất, tìm giá trị lớn nhất.
- [1584. Min Cost to Connect All Points](#p1584): cây khung nhỏ nhất, nền tảng cho cách giải bằng Union-Find kiểu Kruskal.
- [743. Network Delay Time](#p0743): Dijkstra kinh điển với tổng trọng số.

### Bài liên quan (cùng tag)

- [778. Swim in Rising Water](#p0778) (Array, Binary Search, Breadth-First Search, Depth-First Search, Dijkstra's Algorithm, Heap (Priority Queue), Matrix, Union-Find)
- [1970. Last Day Where You Can Still Cross](#p1970) (Array, Binary Search, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812) (Array, Binary Search, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1632"></a>1632. Rank Transform of a Matrix

**Độ khó:** Khó · **Tag:** Array, Union-Find, Graph Theory, Topological Sort, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/rank-transform-of-a-matrix/) · [Lời giải 4 ngôn ngữ](../../hard/1632-rank-transform-of-a-matrix/)

### Bài toán hỏi gì

Thay mỗi phần tử của ma trận bằng một **hạng** nguyên dương sao cho trong cùng một hàng hoặc cùng một cột, thứ tự giữa các hạng khớp với thứ tự giữa các giá trị (bằng nhau thì cùng hạng, lớn hơn thì hạng lớn hơn), và các hạng nhỏ nhất có thể.

### Cách nghĩ

- **Trường hợp một chiều** ([1331. Rank Transform of an Array](01-mang-va-bang-bam.md#p1331)) rất dễ: sắp xếp, giá trị khác nhau tăng dần thì hạng tăng 1. Nhưng ở ma trận, ràng buộc chỉ áp dụng **trong từng hàng và từng cột**, nên hai giá trị khác hàng khác cột có thể cùng hạng.
- **Nhìn như đồ thị ràng buộc:** "ô A phải lớn hơn ô B" là một cạnh có hướng; hạng nhỏ nhất của mỗi ô là độ dài đường dài nhất trỏ tới nó (tư duy sắp xếp tô-pô). Nhưng dựng đầy đủ các cạnh trong mỗi hàng/cột tốn O(m·n·(m+n)), và còn phải xử lý ràng buộc "bằng nhau".
- **Quan sát 1, xử lý theo giá trị tăng dần:** nếu ta gán hạng cho giá trị nhỏ trước, thì khi tới giá trị `v`, mọi ô nhỏ hơn đã có hạng cuối cùng. Ô mới chỉ cần lớn hơn **hạng lớn nhất đã đặt trong hàng và cột của nó**. Ghi lại `rowMax[r]` và `colMax[c]` là đủ, không cần dựng cạnh.
- **Quan sát 2, cái bẫy nằm ở các giá trị bằng nhau:** hai ô cùng giá trị nằm cùng hàng phải cùng hạng; ô thứ hai lại cùng cột với ô thứ ba... tạo thành một chuỗi lan khắp ma trận. Cả nhóm phải chung một hạng = 1 + max(`rowMax`, `colMax`) trên **toàn nhóm**.
- **Câu hỏi mở khóa:** làm sao tìm các nhóm đó nhanh? Coi mỗi hàng và mỗi cột là một đỉnh; mỗi ô `(r, c)` mang giá trị `v` nối đỉnh "hàng r" với đỉnh "cột c". Hai ô cùng nhóm khi và chỉ khi chúng liên thông, và đó đúng là việc của **Union-Find**.

### Kiến thức cần có trước

- Sắp xếp và gom nhóm theo khóa (bảng băm giá trị → danh sách ô).
- Union-Find với nén đường đi, như [684. Redundant Connection](#p0684).
- Mẹo coi hàng và cột là đỉnh của đồ thị hai phía (hàng `0..m-1`, cột `m..m+n-1`).

### Ý tưởng và sơ đồ

Quy trình cho từng giá trị:

```mermaid
flowchart TD
    A["Gom các ô theo giá trị,<br/>duyệt giá trị tăng dần"] --> B["Với giá trị v:<br/>union(hàng r, cột c) cho mỗi ô (r, c)"]
    B --> C["Mỗi nhóm liên thông:<br/>hạng = 1 + max(rowMax, colMax)<br/>trên mọi ô của nhóm"]
    C --> D["Ghi hạng vào ô,<br/>cập nhật rowMax[r], colMax[c]"]
    D --> E["Xóa trạng thái Union-Find<br/>của các đỉnh vừa dùng"]
    E --> A
```

Ví dụ ma trận `[[1, 1, 2], [3, 1, 1], [2, 9, 1]]`. Các ô giá trị 1 là (0,0), (0,1), (1,1), (1,2), (2,2): chúng nối hàng 0 ↔ cột 0, hàng 0 ↔ cột 1, hàng 1 ↔ cột 1, hàng 1 ↔ cột 2, hàng 2 ↔ cột 2, nên tất cả chung một nhóm, cùng hạng 1.

```mermaid
flowchart LR
    R0["Hàng 0"] --- C0["Cột 0"]
    R0 --- C1["Cột 1"]
    R1["Hàng 1"] --- C1
    R1 --- C2["Cột 2"]
    R2["Hàng 2"] --- C2
    C2 --> K(["Một nhóm duy nhất<br/>→ cả năm ô hạng 1"])
```

Sau đó giá trị 2 ở (0,2) và (2,0) không cùng hàng cùng cột nên là hai nhóm riêng; cả hai có max bằng 1, nhận hạng 2. Giá trị 3 ở (1,0): cột 0 đã có hạng 2 (ô (2,0)), nên nhận hạng 3. Giá trị 9 ở (2,1): hàng 2 có hạng 2, cột 1 có hạng 1, nên nhận hạng 3.

### Các bước giải

1. Gom vị trí các ô theo giá trị; duyệt các giá trị theo thứ tự tăng dần.
2. Với mỗi ô `(r, c)` của giá trị hiện tại, hợp nhất đỉnh `r` với đỉnh `m + c`.
3. Với mỗi nhóm (theo gốc của Union-Find), lấy max của `rowMax[r]` và `colMax[c]` trên mọi ô trong nhóm.
4. Gán hạng = max đó + 1 cho từng ô; cập nhật `rowMax[r]` và `colMax[c]`.
5. Đặt lại cha của các đỉnh vừa dùng trước khi sang giá trị kế tiếp.

### Độ phức tạp

- **Thời gian:** O(m·n·log(m·n)), chủ yếu do sắp xếp các giá trị; phần Union-Find gần như tuyến tính.
- **Bộ nhớ:** O(m·n) cho các nhóm và ma trận kết quả.

### Sau bài này bạn nên biết

- **Xử lý theo thứ tự tăng dần** biến một bài ràng buộc toàn cục thành bài cục bộ: chỉ cần nhớ "giá trị lớn nhất đã đặt" của mỗi hàng/cột.
- Ràng buộc **bằng nhau** lan truyền qua nhiều bước, đó là tín hiệu dùng Union-Find để gom thành lớp tương đương.
- Mẹo đồ thị hai phía hàng-cột xuất hiện ở nhiều bài lưới: một ô chính là một cạnh nối hàng và cột của nó.
- Đừng cập nhật `rowMax`/`colMax` trước khi tính xong hạng cho **cả nhóm**, nếu không các ô cùng giá trị sẽ đẩy hạng của nhau lên sai.
- Nhớ làm sạch Union-Find giữa các giá trị; dùng lại trạng thái cũ sẽ nối nhầm các ô khác giá trị.

### Bài nâng cao gợi ý

- [1331. Rank Transform of an Array](01-mang-va-bang-bam.md#p1331): phiên bản một chiều, nên làm trước để nắm khái niệm hạng.
- [1202. Smallest String With Swaps](#p1202): Union-Find gom các vị trí tương đương rồi xử lý từng nhóm.
- [684. Redundant Connection](#p0684): luyện Union-Find cơ bản.
- [778. Swim in Rising Water](#p0778): cũng xử lý ô theo giá trị tăng dần kết hợp Union-Find.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Graph Theory, Matrix, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Graph Theory, Matrix, Topological Sort)
- [1697. Checking Existence of Edge Length Limited Paths](#p1697) (Array, Graph Theory, Sorting, Union-Find)
- [1728. Cat and Mouse II](#p1728) (Array, Graph Theory, Matrix, Topological Sort)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Graph Theory, Matrix, Topological Sort)
- [2392. Build a Matrix With Conditions](#p2392) (Array, Graph Theory, Matrix, Topological Sort)

---

## <a id="p1654"></a>1654. Minimum Jumps to Reach Home

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-jumps-to-reach-home/) · [Lời giải 4 ngôn ngữ](../../medium/1654-minimum-jumps-to-reach-home/)

### Bài toán hỏi gì

Một con bọ đứng ở vị trí 0 trên trục số và muốn về nhà ở vị trí `x`. Mỗi bước nó nhảy tới `a` hoặc lùi `b`, không được lùi hai lần liên tiếp, không được xuống vị trí âm và không được đáp xuống các vị trí cấm. Tìm số bước ít nhất, hoặc -1 nếu không về được.

### Cách nghĩ

- Mỗi bước nhảy tốn đúng 1, và câu hỏi là **số bước ít nhất**: đây là dấu hiệu của **BFS** trên đồ thị ngầm, mỗi vị trí là một đỉnh.
- **Bẫy 1, trạng thái thiếu thông tin:** chỉ biết vị trí là chưa đủ. Từ cùng một vị trí, nếu bước trước là lùi thì không được lùi tiếp. Vậy trạng thái phải là `(vị trí, bước trước có phải lùi không)`. Nếu đánh dấu đã thăm chỉ theo vị trí, ta có thể chặn mất một đường đi đúng (lần đầu tới bằng bước lùi, lần sau tới bằng bước tiến thì còn được lùi).
- **Bẫy 2, trục số vô hạn về bên phải:** BFS cần một trần. Lập luận: sau khi đã vượt qua mọi vị trí cấm và vượt qua `x`, đi xa hơn nữa chỉ lặp lại các mẫu đã có gần hơn, nên luôn có một đường ngắn nhất không vượt quá `max(x, max(forbidden)) + a + b`. Có trần này, số trạng thái hữu hạn và nhỏ.
- Không cần trần cho bên trái vì vị trí âm đã bị cấm.

### Kiến thức cần có trước

- BFS theo tầng để tìm đường ngắn nhất trên đồ thị không trọng số.
- BFS với trạng thái mở rộng (thêm thông tin vào đỉnh): [752. Open the Lock](#p0752).
- Bài nhảy trên mảng bằng BFS: [1306. Jump Game III](#p1306).

### Ý tưởng và sơ đồ

Chuyển trạng thái từ `(p, back)`:

```mermaid
stateDiagram-v2
    direction LR
    state "(p, lùi = false)" as F
    state "(p, lùi = true)" as T
    state "(p + a, lùi = false)" as FA
    state "(p - b, lùi = true)" as TB
    F --> FA: nhảy tới a
    F --> TB: lùi b
    T --> FA: nhảy tới a
```

Ví dụ `forbidden = [14, 4, 18, 1, 15]`, `a = 3`, `b = 15`, `x = 9`: BFS theo tầng.

```mermaid
flowchart LR
    L0["Tầng 0: 0"] --> L1["Tầng 1: 3"]
    L1 --> L2["Tầng 2: 6"]
    L2 --> L3["Tầng 3: 9 = x"]
    L3 --> R(["Đáp án: 3"])
```

Ở ví dụ này chỉ cần nhảy tới; bước lùi trở nên cần thiết khi các vị trí cấm chặn đường tiến, buộc con bọ vượt quá `x` rồi lùi về.

### Các bước giải

1. Đưa các vị trí cấm vào tập hợp; đặt `limit = max(x, max(forbidden)) + a + b`.
2. Tạo bảng `seen[vị trí][lùi]`, đánh dấu `(0, false)` và đưa vào hàng đợi.
3. BFS theo tầng. Với `(p, back)`: nếu `p = x` trả về số tầng. Thử `p + a` nếu không vượt `limit`, không cấm, chưa thăm. Nếu `back` là false, thử `p - b` nếu không âm, không cấm, chưa thăm.
4. Hàng đợi rỗng mà chưa tới `x` thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(limit), mỗi trong `2 · (limit + 1)` trạng thái xử lý một lần.
- **Bộ nhớ:** O(limit) cho bảng đánh dấu và hàng đợi.

### Sau bài này bạn nên biết

- Khi luật di chuyển phụ thuộc vào **bước trước**, hãy đưa thông tin đó vào trạng thái và đánh dấu đã thăm theo **cả trạng thái**.
- Không gian vô hạn cần một **trần có lập luận**; đặt trần quá nhỏ sẽ sai, quá lớn chỉ tốn thêm thời gian.
- Đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh thêm trùng.

### Bài nâng cao gợi ý

- [1306. Jump Game III](#p1306): BFS/DFS trên các bước nhảy, không có ràng buộc về bước trước.
- [1345. Jump Game IV](#p1345): BFS với cạnh "nhảy tới mọi ô cùng giá trị", cần mẹo để không bị O(n²).
- [864. Shortest Path to Get All Keys](#p0864): BFS với trạng thái mở rộng bằng bitmask chìa khóa.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Hash Table)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table)
- [752. Open the Lock](#p0752) (Array, Breadth-First Search, Hash Table)
- [815. Bus Routes](#p0815) (Array, Breadth-First Search, Hash Table)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Hash Table)

---

## <a id="p1697"></a>1697. Checking Existence of Edge Length Limited Paths

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Union-Find, Graph Theory, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/) · [Lời giải 4 ngôn ngữ](../../hard/1697-checking-existence-of-edge-length-limited-paths/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng có trọng số trên cạnh (có thể có nhiều cạnh giữa cùng một cặp đỉnh) và nhiều truy vấn `(p, q, limit)`. Với mỗi truy vấn, hỏi có đường đi từ `p` tới `q` mà **mọi cạnh** trên đường đều ngắn hơn hẳn `limit` hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, chỉ giữ các cạnh ngắn hơn `limit` rồi BFS/DFS từ `p`. Mỗi truy vấn O(n + E), với 10^5 truy vấn và 10^5 cạnh là 10^10: quá chậm.
- **Quan sát 1:** đáp án của một truy vấn chỉ phụ thuộc **tập cạnh ngắn hơn `limit`**, và câu hỏi chỉ là "p và q có cùng thành phần liên thông không?".
- **Quan sát 2 (đơn điệu):** khi `limit` tăng, tập cạnh được phép chỉ **thêm vào**, không bao giờ bớt đi. Các thành phần liên thông chỉ có thể **gộp lại**.
- **Hệ quả:** ta không buộc phải trả lời truy vấn theo thứ tự đề cho. Hãy **xử lý ngoại tuyến (offline)**: sắp truy vấn theo `limit` tăng dần, sắp cạnh theo độ dài, rồi dùng một con trỏ thêm dần cạnh vào cấu trúc **hợp nhất - tìm (Union-Find)**. Mỗi cạnh chỉ được thêm một lần; mỗi truy vấn chỉ còn là hai lần `find`.
- Union-Find hợp với bài này vì nó giỏi đúng hai việc: gộp thành phần và hỏi hai đỉnh có cùng thành phần, nhưng không xóa được cạnh. Sắp xếp theo `limit` tăng dần đảm bảo ta không bao giờ cần xóa.

### Kiến thức cần có trước

- Cấu trúc Union-Find với nén đường đi: [547. Number of Provinces](#p0547), [684. Redundant Connection](#p0684).
- Sắp xếp chỉ số theo một khóa để giữ được vị trí ban đầu của truy vấn.
- Ý tưởng thêm cạnh theo thứ tự trọng số tăng dần, giống thuật toán Kruskal: [1584. Min Cost to Connect All Points](#p1584).

### Ý tưởng và sơ đồ

Hai danh sách đã sắp chạy song song: con trỏ cạnh `e` chỉ tiến, không lùi.

```mermaid
flowchart TD
    A["Sắp cạnh theo độ dài<br/>Sắp chỉ số truy vấn theo limit"] --> B["Lấy truy vấn kế tiếp (p, q, limit)"]
    B --> C{"edges[e] ngắn hơn limit?"}
    C -- "Có" --> D["union(u, v), e += 1"] --> C
    C -- "Không" --> E["ans[chỉ số gốc] = (find(p) == find(q))"]
    E --> F{"Còn truy vấn?"}
    F -- "Có" --> B
    F -- "Không" --> R(["Trả về ans"])
```

Ví dụ: 5 đỉnh, cạnh `0-1 (10)`, `1-2 (5)`, `2-3 (9)`, `3-4 (13)`; truy vấn `(1, 4, 13)` và `(0, 4, 14)`. Sắp theo limit, truy vấn 13 đi trước:

```mermaid
flowchart LR
    Q1["limit 13: thêm cạnh 5, 9, 10<br/>thành phần {0,1,2,3} và {4}"] --> A1["(1, 4): khác thành phần → false"]
    A1 --> Q2["limit 14: thêm cạnh 13<br/>thành phần {0,1,2,3,4}"]
    Q2 --> A2["(0, 4): cùng thành phần → true"]
```

Cạnh dài đúng 13 **không** được thêm cho truy vấn `limit = 13`, vì điều kiện là ngắn hơn hẳn.

### Các bước giải

1. Sắp `edgeList` theo độ dài; tạo danh sách chỉ số truy vấn và sắp theo `limit`.
2. Khởi tạo `parent[i] = i` cho mọi đỉnh, con trỏ `e = 0`.
3. Với mỗi truy vấn theo thứ tự đã sắp: trong khi `edges[e]` có độ dài `< limit`, gộp hai đầu mút và tăng `e`.
4. Ghi `find(p) == find(q)` vào vị trí gốc của truy vấn.
5. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(E log E + Q log Q) cho sắp xếp, cộng (E + Q)·α(n) cho Union-Find, gần như tuyến tính.
- **Bộ nhớ:** O(n + Q) cho mảng cha, thứ tự truy vấn và kết quả.

### Sau bài này bạn nên biết

- Khi đề cho **tất cả truy vấn từ đầu**, hãy nghĩ tới xử lý **ngoại tuyến**: sắp truy vấn theo thứ tự thuận lợi nhất cho cấu trúc dữ liệu.
- Union-Find không xóa được; hãy sắp sao cho chỉ cần **thêm**. Nếu buộc phải xóa, thường có thể đảo ngược thời gian để biến xóa thành thêm.
- Cẩn thận **bất đẳng thức chặt** (`<` chứ không phải `<=`) khi so độ dài cạnh với `limit`.
- Nhớ lưu chỉ số gốc của truy vấn trước khi sắp, nếu không sẽ trả lời sai thứ tự.
- Cạnh song song không gây vấn đề: Union-Find bỏ qua cạnh nối hai đỉnh đã cùng thành phần.

### Bài nâng cao gợi ý

- [1584. Min Cost to Connect All Points](#p1584): Kruskal, cùng mẫu "sắp cạnh tăng dần rồi gộp".
- [1631. Path With Minimum Effort](#p1631): tìm đường mà cạnh lớn nhất nhỏ nhất, giải được bằng Union-Find thêm cạnh theo thứ tự.
- [778. Swim in Rising Water](#p0778): mực nước tăng dần làm các ô liên thông dần, cùng tư duy đơn điệu.

### Bài liên quan (cùng tag)

- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Sorting, Union-Find)
- [1782. Count Pairs Of Nodes](#p1782) (Array, Graph Theory, Sorting, Two Pointers)
- [2421. Number of Good Paths](#p2421) (Array, Graph Theory, Sorting, Union-Find)
- [2503. Maximum Number of Points From Grid Queries](#p2503) (Array, Sorting, Two Pointers, Union-Find)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Graph Theory, Sorting, Two Pointers)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting, Two Pointers)

---

## <a id="p1719"></a>1719. Number Of Ways To Reconstruct A Tree

**Độ khó:** Khó · **Tag:** Array, Hash Table, Tree, Graph Theory, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/1719-number-of-ways-to-reconstruct-a-tree/)

### Bài toán hỏi gì

Cho danh sách các cặp nút. Đếm số cây có gốc dựng trên đúng các nút này sao cho hai nút tạo thành một cặp **khi và chỉ khi** nút này là tổ tiên của nút kia. Trả về 0 nếu không có cây nào, 1 nếu có đúng một cây, 2 nếu có nhiều hơn một.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn cha cho mỗi nút rồi kiểm tra. Số cách là hàm mũ theo số nút (tới 500 nút), hoàn toàn không khả thi.
- **Gọi tên quan hệ:** hai nút "có liên hệ" khi chúng tạo thành một cặp. Gọi `deg(v)` là số nút có liên hệ với `v`. Trong cây hợp lệ, `v` liên hệ với **mọi tổ tiên và mọi con cháu** của nó.
- **Quan sát 1:** gốc là tổ tiên của tất cả, nên `deg(gốc) = n - 1`. Không có nút như vậy thì trả về 0 ngay.
- **Quan sát 2:** nếu `p` là tổ tiên của `v` thì mọi nút liên hệ với `v` (trừ `p`) cũng liên hệ với `p`: con cháu của `v` là con cháu của `p`, tổ tiên của `v` hoặc là `p`, hoặc là tổ tiên hay con cháu của `p`. Vậy **bậc không giảm khi đi lên** cây.
- **Câu hỏi then chốt:** *cha của `v` là ai?* Là tổ tiên gần nhất, tức trong các nút liên hệ với `v` có bậc `>= deg(v)`, chọn nút có **bậc nhỏ nhất**. Chọn xong thì chỉ cần kiểm tra quan hệ bao hàm ở trên; sai ở bất kỳ nút nào là trả về 0.
- **Khi nào nhiều cây?** Nếu `deg(cha) = deg(v)` thì hai tập liên hệ của chúng giống hệt nhau, nên đổi chỗ hai nút vẫn ra cây hợp lệ: đáp án là 2 (trừ khi nút khác làm hỏng thành 0).

### Kiến thức cần có trước

- Cây có gốc, quan hệ tổ tiên và con cháu; xem [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) để ôn cấu trúc cây.
- Danh sách kề bằng tập hợp băm, tra cứu O(1).
- Lập luận "bất biến cần có" để tìm điều kiện cần rồi kiểm tra đủ.

### Ý tưởng và sơ đồ

Xử lý một nút `v` không phải gốc:

```mermaid
flowchart TD
    V["Nút v, bậc d"] --> P["Trong các nút liên hệ với v có bậc >= d,<br/>chọn nút bậc nhỏ nhất làm cha"]
    P --> Q1{"Có cha?"}
    Q1 -- "Không" --> Z(["Trả về 0"])
    Q1 -- "Có" --> Q2{"Mọi nút liên hệ với v<br/>(trừ cha) đều liên hệ với cha?"}
    Q2 -- "Không" --> Z
    Q2 -- "Có" --> Q3{"bậc cha = d?"}
    Q3 -- "Có" --> T["Ghi nhớ: đáp án là 2"]
    Q3 -- "Không" --> N["Sang nút kế"]
    T --> N
```

Ví dụ cặp `[[1,2],[2,3],[1,3]]`: mọi nút đều có bậc 2 = n - 1. Chọn 1 làm gốc. Nút 2 chọn cha bậc nhỏ nhất `>= 2` (là 1 hoặc 3, đều bậc 2), bậc bằng nhau nên đáp án 2. Thật vậy, chuỗi `1 → 2 → 3` và `1 → 3 → 2` đều hợp lệ.

```mermaid
flowchart LR
    subgraph C1["Cây A"]
        A1["1"] --> A2["2"] --> A3["3"]
    end
    subgraph C2["Cây B"]
        B1["1"] --> B3["3"] --> B2["2"]
    end
```

### Các bước giải

1. Dựng tập liên hệ `adj[v]` từ các cặp; `n` là số nút khác nhau.
2. Tìm một nút có bậc `n - 1` làm gốc; không có thì trả về 0.
3. Với mỗi nút khác: chọn cha như trên; không có cha thì trả về 0.
4. Kiểm tra mọi nút liên hệ với `v` (trừ cha) nằm trong `adj[cha]`; sai thì trả về 0.
5. Nếu bậc cha bằng bậc `v`, đánh dấu đáp án 2.
6. Trả về 2 nếu đã đánh dấu, ngược lại 1.

### Độ phức tạp

- **Thời gian:** O(n + m) với `m` cặp: mỗi nút duyệt tập liên hệ của mình hai lần, mỗi lần tra tập băm O(1).
- **Bộ nhớ:** O(n + m) cho các tập liên hệ.

### Sau bài này bạn nên biết

- Biến "đếm cây" thành **kiểm tra một cấu trúc bắt buộc**: tìm điều kiện cần (bậc, bao hàm) đủ mạnh để xác định duy nhất cha của mỗi nút.
- **Bậc là thứ tự tự nhiên** trên quan hệ tổ tiên: càng lên cao càng liên hệ với nhiều nút.
- Tính không duy nhất đến từ **các nút không phân biệt được** (cùng tập liên hệ).
- Không cần dựng cây thật; chỉ cần kiểm tra quan hệ cha con cục bộ.

### Bài nâng cao gợi ý

- [1361. Validate Binary Tree Nodes](#p1361): kiểm tra một tập quan hệ có tạo thành đúng một cây không.
- [1462. Course Schedule IV](#p1462): truy vấn quan hệ tổ tiên trong đồ thị có hướng.
- [2192. All Ancestors of a Node in a Directed Acyclic Graph](#p2192): tính tập tổ tiên của từng nút.
- [310. Minimum Height Trees](#p0310): một bài khác suy luận cấu trúc cây từ bậc của các nút.

### Bài liên quan (cùng tag)

- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Graph Theory, Hash Table, Tree)
- [2421. Number of Good Paths](#p2421) (Array, Graph Theory, Hash Table, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Hash Table, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](13-cay-nhi-phan.md#p0106) (Array, Hash Table, Tree)
- [690. Employee Importance](#p0690) (Array, Hash Table, Tree)
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874) (Array, Hash Table, Simulation)

---

## <a id="p1722"></a>1722. Minimize Hamming Distance After Swap Operations

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/) · [Lời giải 4 ngôn ngữ](../../medium/1722-minimize-hamming-distance-after-swap-operations/)

### Bài toán hỏi gì

Cho hai mảng cùng độ dài `source` và `target`, cùng một danh sách các cặp chỉ số mà ta được phép đổi chỗ hai phần tử của `source`, bao nhiêu lần và theo thứ tự nào cũng được. Hỏi số vị trí mà `source` và `target` vẫn khác nhau, nhỏ nhất là bao nhiêu.

### Cách nghĩ

- **Ngây thơ:** mô phỏng các phép đổi chỗ để tìm cách sắp xếp tốt nhất. Không gian trạng thái là mọi hoán vị, quá lớn.
- **Câu hỏi then chốt:** *với các phép đổi được phép, những phần tử nào có thể tới được những vị trí nào?* Coi chỉ số là đỉnh, mỗi cặp đổi chỗ là một cạnh. Trong một **thành phần liên thông**, các phép đổi lặp lại tạo ra được **mọi hoán vị** của các giá trị nằm trong đó (giống như các phép đổi kề nhau sinh ra mọi hoán vị).
- Vậy mỗi thành phần là một **túi giá trị** sắp xếp tùy ý trên các vị trí của nó. Thứ tự không còn quan trọng, chỉ còn **số lượng** từng giá trị.
- Trong một thành phần, mỗi giá trị cần của `target` mà túi còn cung cấp được thì khớp, không được thì tính là một vị trí sai. Các thành phần độc lập nhau, nên cộng lại.
- Để tìm thành phần liên thông nhanh, dùng **Union-Find** (hoặc DFS).

### Kiến thức cần có trước

- Union-Find với nén đường đi, và tư duy đếm thành phần liên thông như [200. Number of Islands](#p0200).
- Đếm tần suất bằng bảng băm.
- Ý niệm: các phép đổi chỗ trên một đồ thị liên thông sinh ra mọi hoán vị.

### Ý tưởng và sơ đồ

Từ phép đổi chỗ tới túi giá trị:

```mermaid
flowchart LR
    A["Cặp đổi chỗ = cạnh"] --> B["Union-Find gom chỉ số<br/>thành thành phần"]
    B --> C["Mỗi thành phần: túi đếm<br/>giá trị của source"]
    C --> D["Với mỗi i: lấy target[i]<br/>từ túi của thành phần"]
    D --> E(["Không lấy được thì +1 sai"])
```

Ví dụ `source = [1, 2, 3, 4]`, `target = [2, 1, 4, 5]`, đổi được `[0, 1]` và `[2, 3]`:

```mermaid
flowchart TD
    subgraph G1["Thành phần {0, 1}"]
        X1["Túi: {1, 2}"] --> Y1["target cần 2, 1<br/>đều có, 0 sai"]
    end
    subgraph G2["Thành phần {2, 3}"]
        X2["Túi: {3, 4}"] --> Y2["target cần 4 (có), 5 (không)<br/>1 sai"]
    end
    Y1 --> T(["Tổng: 1"])
    Y2 --> T
```

### Các bước giải

1. Khởi tạo Union-Find cho `n` chỉ số; hợp nhất hai đầu của mỗi cặp đổi chỗ.
2. Với mỗi chỉ số `i`, tăng đếm `source[i]` trong túi của gốc `find(i)`.
3. Với mỗi chỉ số `i`: nếu túi của `find(i)` còn `target[i]` thì giảm đếm, ngược lại tăng biến đếm sai.
4. Trả về số vị trí sai.

### Độ phức tạp

- **Thời gian:** O((n + m) · α(n)) với `m` cặp đổi chỗ; α là hàm Ackermann ngược, gần như hằng số.
- **Bộ nhớ:** O(n) cho mảng cha và các túi đếm.

### Sau bài này bạn nên biết

- **Đổi chỗ tùy ý trong một nhóm = sắp xếp tự do**: khi đó chỉ còn số lượng là quan trọng.
- Nhận ra "phép biến đổi lặp lại không giới hạn" thường dẫn tới **thành phần liên thông**.
- Union-Find cần cả nén đường đi (hoặc hợp theo hạng) để đạt gần O(1) mỗi thao tác.
- Coi chừng giá trị lặp: túi phải là **multiset** (đếm), không phải tập hợp.

### Bài nâng cao gợi ý

- [1202. Smallest String With Swaps](#p1202): cùng mô hình thành phần, nhưng sắp xếp mỗi túi để có chuỗi nhỏ nhất.
- [990. Satisfiability of Equality Equations](#p0990): Union-Find gom các biến bằng nhau rồi kiểm tra mâu thuẫn.
- [721. Accounts Merge](#p0721): gom nhóm bằng Union-Find trên dữ liệu thực tế.
- [547. Number of Provinces](#p0547): bài nhập môn đếm thành phần liên thông.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Depth-First Search, Union-Find)
- [200. Number of Islands](#p0200) (Array, Depth-First Search, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Depth-First Search, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Depth-First Search, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Depth-First Search, Union-Find)

---

## <a id="p1728"></a>1728. Cat and Mouse II

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Matrix, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/cat-and-mouse-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1728-cat-and-mouse-ii/)

### Bài toán hỏi gì

Trên một lưới nhỏ có tường, chuột và mèo lần lượt di chuyển (chuột đi trước). Mỗi con được đứng yên hoặc nhảy thẳng theo một hướng tối đa một số ô cho trước, không xuyên tường. Mèo thắng nếu bắt được chuột hoặc tới chỗ thức ăn trước; chuột thắng nếu tới thức ăn; nếu ván kéo dài mãi thì mèo thắng. Hỏi chuột có chắc thắng không khi cả hai chơi tối ưu.

### Cách nghĩ

- **Trạng thái của ván** gồm ba thứ: ô của chuột, ô của mèo, và lượt ai. Lưới tối đa 8 × 8 nên có tối đa 64 × 64 × 2 = 8192 trạng thái, rất ít.
- **Ngây thơ:** minimax đệ quy có ghi nhớ: "chuột thắng nếu có một nước đi dẫn tới trạng thái chuột thắng". Vấn đề là đồ thị trạng thái **có chu trình** (cả hai có thể đứng yên hoặc đi tới đi lui). Đệ quy gặp lại trạng thái đang tính dở thì không biết trả lời gì. Cách vá phổ biến là thêm số lượt vào trạng thái (giới hạn 1000 lượt của đề), nhưng như vậy số trạng thái nhân lên rất nhiều và lập luận dễ sai.
- **Câu hỏi then chốt:** trạng thái nào biết chắc kết quả? Các trạng thái **kết thúc**: cùng ô (mèo thắng), mèo ở thức ăn (mèo thắng), chuột ở thức ăn (chuột thắng). Vậy hãy **đi ngược** từ chúng, giống sắp xếp tô-pô:
  - Nếu trạng thái `S` là thắng cho người vừa đi tới `S`, thì trạng thái trước đó (đến lượt người ấy) cũng là thắng: chỉ việc đi nước này.
  - Nếu `S` là thua cho người vừa đi, giảm "số nước đi chưa rõ kết quả" của trạng thái trước. Khi bộ đếm về 0, **mọi** nước đều thua, nên trạng thái trước là thắng cho đối thủ.
- Trạng thái nào không bao giờ được quyết định là nơi không ai ép được thắng, ván có thể lặp vô hạn, và theo luật thì mèo thắng. Chu trình không còn là vấn đề.
- Nhảy theo đường thẳng có tính đối xứng: ô `x` tới được ô `y` thì `y` cũng tới được `x`. Nhờ vậy danh sách "ô có thể đi tới" dùng luôn làm danh sách "ô có thể đến từ".

### Kiến thức cần có trước

- Minimax và khái niệm trạng thái thắng/thua trong trò chơi hai người, xem [292. Nim Game](05-toan-va-bit.md#p0292), [877. Stone Game](10-quy-hoach-dong.md#p0877).
- Sắp xếp tô-pô bằng BFS với bậc vào (thuật toán Kahn).
- Bài nền tảng cùng kỹ thuật: [913. Cat and Mouse](10-quy-hoach-dong.md#p0913).

### Ý tưởng và sơ đồ

Hai quy tắc lan truyền ngược khi một trạng thái vừa được quyết định:

```mermaid
flowchart TD
    D["Trạng thái S vừa có kết quả"] --> P["Xét trạng thái trước P<br/>(người kia vừa đi từ P tới S)"]
    P --> Q{"P đã có kết quả?"}
    Q -- "Rồi" --> SKIP["Bỏ qua"]
    Q -- "Chưa" --> W{"Người đi ở P thắng tại S?"}
    W -- "Có" --> WIN["P: người đi ở P thắng<br/>đưa P vào hàng đợi"]
    W -- "Không" --> DEC["degree[P] -= 1"]
    DEC --> Z{"degree[P] = 0?"}
    Z -- "Có" --> LOSE["P: người đi ở P thua<br/>đưa P vào hàng đợi"]
    Z -- "Không" --> WAIT["Chờ thêm thông tin"]
```

Toàn bộ quy trình:

```mermaid
flowchart LR
    A["Tính danh sách nước đi<br/>của chuột và mèo cho mỗi ô"] --> B["degree = số nước đi<br/>của người tới lượt"]
    B --> C["Đánh dấu trạng thái kết thúc<br/>đưa vào hàng đợi"]
    C --> E["BFS ngược theo hai quy tắc"]
    E --> F{"(chuột, mèo, lượt chuột)<br/>là chuột thắng?"}
    F -- "Có" --> T(["true"])
    F -- "Không hoặc chưa rõ" --> N(["false"])
```

Ví dụ `["M.C...F"]`: với bước nhảy chuột 4, chuột nhảy qua mèo tới gần thức ăn; với bước nhảy 3 thì mèo luôn chặn kịp, nên trạng thái đầu không bao giờ được đánh dấu chuột thắng.

### Các bước giải

1. Tìm vị trí `M`, `C`, `F`. Với mỗi ô không phải tường, tính danh sách ô chuột tới được và ô mèo tới được (gồm cả chính ô đó vì được đứng yên).
2. Khởi tạo `degree[m][c][lượt chuột] = số nước của chuột tại m`, `degree[m][c][lượt mèo] = số nước của mèo tại c`.
3. Đánh dấu mọi trạng thái kết thúc và đưa vào hàng đợi.
4. Lấy trạng thái ra, duyệt các trạng thái trước nó (nếu đang lượt chuột thì mèo vừa đi, và ngược lại), áp dụng hai quy tắc ở trên.
5. Trả về việc trạng thái ban đầu (lượt chuột) có được đánh dấu chuột thắng hay không.

### Độ phức tạp

- **Thời gian:** O(S · (R + C)), với S = (R·C)² · 2 trạng thái và mỗi trạng thái có O(R + C) nước đi. Với lưới 8 × 8 chỉ vài trăm nghìn thao tác.
- **Bộ nhớ:** O(S) cho kết quả và bậc.

### Sau bài này bạn nên biết

- Trò chơi trên **đồ thị có chu trình** nên giải bằng **phân tích ngược** (retrograde analysis) từ trạng thái kết thúc, không dùng đệ quy thuần.
- "Thắng nếu **có một** nước dẫn tới thắng; thua nếu **mọi** nước dẫn tới thua": bộ đếm `degree` chính là cách kiểm tra "mọi" một cách tăng dần.
- Trạng thái không được quyết định = hòa (lặp vô hạn); đọc kỹ luật để biết hòa thuộc về ai.
- Kiểm tra lời giải bằng một chương trình vét cạn có giới hạn số lượt trên lưới nhỏ là cách rất tốt để bắt lỗi ở loại bài này.

### Bài nâng cao gợi ý

- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913): phiên bản trên đồ thị, cùng kỹ thuật BFS ngược, là bài nên làm trước.
- [1510. Stone Game IV](10-quy-hoach-dong.md#p1510): trò chơi không có chu trình, minimax quy hoạch động thuần.
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486): minimax theo hiệu điểm, quy hoạch động trên đoạn.
- [292. Nim Game](05-toan-va-bit.md#p0292): nhập môn trạng thái thắng/thua.

### Bài liên quan (cùng tag)

- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913) (Dynamic Programming, Game Theory, Graph Theory, Math, Memoization, Minimax, Topological Sort, Zero-Sum Game)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Dynamic Programming, Graph Theory, Matrix, Memoization, Topological Sort)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1733"></a>1733. Minimum Number of People to Teach

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-people-to-teach/) · [Lời giải 4 ngôn ngữ](../../medium/1733-minimum-number-of-people-to-teach/)

### Bài toán hỏi gì

Có một số người dùng, mỗi người biết vài ngôn ngữ, và một danh sách cặp bạn bè. Được chọn **đúng một** ngôn ngữ để dạy cho một số người. Hỏi phải dạy ít nhất bao nhiêu người để mọi cặp bạn bè đều có chung ít nhất một ngôn ngữ.

### Cách nghĩ

- **Ngây thơ:** thử từng ngôn ngữ `L`, rồi với mỗi cặp bạn chưa nói chuyện được thì dạy `L` cho ai chưa biết. Thực ra đây đã gần đúng lời giải, chỉ cần làm rõ "ai phải học".
- **Bỏ phần không liên quan:** cặp bạn đã có ngôn ngữ chung thì ổn, không cần đụng tới, dù ngôn ngữ chung của họ không phải `L`.
- **Câu hỏi then chốt:** với một cặp chưa có ngôn ngữ chung, sau khi dạy họ sẽ chung ngôn ngữ nào? Chỉ có thể là `L`, vì ngoài `L` không ai học thêm gì. Vậy **cả hai** người phải biết `L`.
- Gọi `stuck` là tập người xuất hiện trong ít nhất một cặp "kẹt". Chọn `L` thì phải dạy đúng những người trong `stuck` chưa biết `L`, tức `|stuck| − số người trong stuck đã biết L`. Muốn ít nhất thì chọn `L` **được nhiều người trong stuck biết nhất**: một lựa chọn tham lam đơn giản.
- Lưu ý: phải đếm theo **người** (dùng tập), không theo cặp, vì một người có thể nằm trong nhiều cặp kẹt nhưng chỉ cần dạy một lần.

### Kiến thức cần có trước

- Tập hợp (set) và phép kiểm tra hai tập có giao nhau không.
- Đếm tần suất bằng mảng.

### Ý tưởng và sơ đồ

Luồng xử lý:

```mermaid
flowchart TD
    A["Mỗi cặp bạn (u, v)"] --> Q{"Hai tập ngôn ngữ<br/>có giao nhau?"}
    Q -- "Có" --> OK["Bỏ qua"]
    Q -- "Không" --> S["Thêm u, v vào stuck"]
    S --> C["Đếm số người trong stuck<br/>biết từng ngôn ngữ"]
    C --> R(["|stuck| − max đếm"])
```

Ví dụ: 3 ngôn ngữ, người 1 biết {2}, người 2 biết {1, 3}, người 3 biết {1, 2}, người 4 biết {3}; bạn bè (1,4), (1,2), (3,4), (2,3):

```mermaid
flowchart LR
    F1["(1,4): {2} và {3} kẹt"] --> ST["stuck = {1, 2, 3, 4}"]
    F2["(1,2): {2} và {1,3} kẹt"] --> ST
    F3["(3,4): {1,2} và {3} kẹt"] --> ST
    F4["(2,3): chung 1, ổn"]
    ST --> CNT["ngôn ngữ 1: 2 người<br/>ngôn ngữ 2: 2 người<br/>ngôn ngữ 3: 2 người"]
    CNT --> ANS(["4 − 2 = 2"])
```

### Các bước giải

1. Chuyển danh sách ngôn ngữ của mỗi người thành tập.
2. Với mỗi cặp bạn mà hai tập rời nhau, thêm cả hai người vào `stuck`.
3. Nếu `stuck` rỗng, trả về 0.
4. Đếm cho mỗi ngôn ngữ số người trong `stuck` biết nó.
5. Trả về `|stuck|` trừ số đếm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(f · k + m · k), với f là số cặp bạn, m số người, k số ngôn ngữ mỗi người.
- **Bộ nhớ:** O(m · k) cho các tập.

### Sau bài này bạn nên biết

- Bước đầu tiên của nhiều bài tham lam là **lọc bỏ phần đã thỏa mãn**, chỉ giữ phần "có vấn đề".
- Ràng buộc "chỉ chọn một" thường khiến bài toán tách ra: thử từng lựa chọn, và mỗi lựa chọn có chi phí tính được trực tiếp.
- Cẩn thận với **chỉ số bắt đầu từ 1** trong danh sách bạn bè, và với việc đếm trùng người.

### Bài nâng cao gợi ý

- [1615. Maximal Network Rank](#p1615): đếm trên các cạnh của đồ thị, chú ý cặp nối trực tiếp.
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): đếm bậc vào/ra từ danh sách cặp quan hệ.
- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): chọn tập nhỏ nhất dựa trên một quan sát đơn giản về đồ thị.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Hash Table)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Hash Table)
- [846. Hand of Straights](11-tham-lam.md#p0846) (Array, Greedy, Hash Table)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table)

---

## <a id="p1761"></a>1761. Minimum Degree of a Connected Trio in a Graph

**Độ khó:** Khó · **Tag:** Graph Theory, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/) · [Lời giải 4 ngôn ngữ](../../hard/1761-minimum-degree-of-a-connected-trio-in-a-graph/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng. Một **bộ ba liên thông** là ba đỉnh đôi một có cạnh nối (một tam giác). **Bậc** của bộ ba là số cạnh có đúng một đầu nằm trong bộ ba. Tìm bậc nhỏ nhất của một bộ ba, hoặc trả về -1 nếu đồ thị không có tam giác.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba đỉnh `(u, v, w)`, kiểm tra ba cạnh, rồi đếm các cạnh đi ra ngoài bằng cách duyệt hàng xóm. Liệt kê là O(n³) và mỗi lần đếm thêm O(n): quá chậm.
- **Câu hỏi 1: có cần duyệt để đếm cạnh đi ra không?** Không. Mỗi đỉnh của tam giác dùng đúng **2 cạnh** của nó để nối với hai đỉnh còn lại, mọi cạnh khác của nó đều đi ra ngoài. Vậy bậc của bộ ba là `deg(u) + deg(v) + deg(w) - 6`. Tính bậc từng đỉnh một lần là xong.
- **Câu hỏi 2: liệt kê tam giác thế nào cho gọn?** Mỗi tam giác chứa một cạnh `(u, v)` và một đỉnh `w` kề cả `u` lẫn `v`. Duyệt mọi cạnh, rồi mọi `w`; với **ma trận kề**, kiểm tra "`w` kề `u` và `v`" là O(1).
- Với `n ≤ 400`, ma trận kề chỉ có 160 000 ô, và số phép kiểm tra tối đa khoảng E·n, chấp nhận được.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng ma trận kề và danh sách kề; bậc của một đỉnh.
- Liệt kê tam giác trong đồ thị.

### Ý tưởng và sơ đồ

Tách phần "đếm cạnh đi ra" khỏi phần "tìm tam giác":

```mermaid
flowchart TD
    A["Đọc cạnh: ma trận kề adj, mảng bậc deg"] --> B["Với mỗi cạnh (u, v)"]
    B --> C["Với mỗi đỉnh w"]
    C --> Q{"adj[u][w] và adj[v][w]?"}
    Q -- "Có: tam giác u-v-w" --> D["best = min(best,<br/>deg u + deg v + deg w - 6)"]
    Q -- "Không" --> C
    D --> C
    C --> R(["best, hoặc -1 nếu không có tam giác"])
```

Ví dụ: 6 đỉnh, cạnh `1-2, 1-3, 3-2, 4-1, 5-2, 3-6`. Tam giác duy nhất là `{1, 2, 3}`, mỗi đỉnh có bậc 3:

```mermaid
flowchart LR
    N1["1 (bậc 3)"] --- N2["2 (bậc 3)"]
    N2 --- N3["3 (bậc 3)"]
    N3 --- N1
    N1 -- "ra ngoài" --- N4["4"]
    N2 -- "ra ngoài" --- N5["5"]
    N3 -- "ra ngoài" --- N6["6"]
```

Bậc của bộ ba = `3 + 3 + 3 - 6 = 3`, đúng bằng ba cạnh tới `4`, `5`, `6`.

### Các bước giải

1. Dựng ma trận kề (hoặc tập kề) và đếm bậc mọi đỉnh.
2. Với mỗi cạnh `(u, v)`, với mỗi đỉnh `w` kề cả `u` và `v`, cập nhật `best = min(best, deg[u] + deg[v] + deg[w] - 6)`.
3. Trả về `best`, hoặc -1 nếu chưa tìm thấy tam giác nào.

### Độ phức tạp

- **Thời gian:** O(E·n): mỗi cạnh thử mọi đỉnh thứ ba, mỗi lần kiểm tra O(1). (Bản Python lấy giao hai tập kề, cùng ý tưởng.)
- **Bộ nhớ:** O(n²) cho ma trận kề.

### Sau bài này bạn nên biết

- Đừng tính lại thứ có thể **suy ra bằng công thức**: số cạnh đi ra của một cụm đỉnh = tổng bậc − 2 × số cạnh bên trong.
- Liệt kê tam giác qua "cạnh + đỉnh chung" hiệu quả hơn liệt kê mọi bộ ba đỉnh.
- Ma trận kề phù hợp khi `n` nhỏ (vài trăm) và cần kiểm tra cạnh tồn tại liên tục; khi `n` lớn và đồ thị thưa thì dùng tập kề và giao tập.
- Mỗi tam giác bị gặp nhiều lần (qua mỗi cạnh của nó); với bài lấy min thì không sao, nhưng với bài **đếm** tam giác phải chia đúng số lần lặp.

### Bài nâng cao gợi ý

- [1615. Maximal Network Rank](#p1615): cũng dùng công thức tổng bậc trừ cạnh chung, cho cặp đỉnh.
- [2242. Maximum Score of a Node Sequence](#p2242): duyệt cạnh làm trục giữa rồi chọn đỉnh hai đầu, cùng tư duy "cạnh + láng giềng".
- [1782. Count Pairs Of Nodes](#p1782): đếm cặp đỉnh theo tổng bậc, có hiệu chỉnh cho các cạnh chung.

### Bài liên quan (cùng tag)

- [2242. Maximum Score of a Node Sequence](#p2242) (Enumeration, Graph Theory)
- [2959. Number of Possible Sets of Closing Branches](#p2959) (Enumeration, Graph Theory)
- [3435. Frequencies of Shortest Supersequences](#p3435) (Enumeration, Graph Theory)
- [133. Clone Graph](#p0133) (Graph Theory)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Enumeration)
- [207. Course Schedule](#p0207) (Graph Theory)

---

## <a id="p1765"></a>1765. Map of Highest Peak

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/map-of-highest-peak/) · [Lời giải 4 ngôn ngữ](../../medium/1765-map-of-highest-peak/)

### Bài toán hỏi gì

Cho một lưới đánh dấu ô nước và ô đất. Cần gán cho mỗi ô một độ cao không âm: ô nước cao 0, hai ô kề nhau chênh nhau không quá 1, và ô cao nhất phải cao nhất có thể. Trả về lưới độ cao.

### Cách nghĩ

- **Hiểu ràng buộc trước khi tìm thuật toán:** đi từ một ô nước, mỗi bước sang ô kề chỉ tăng được tối đa 1. Vậy một ô đất **không thể** cao hơn khoảng cách (số bước) từ nó tới ô nước gần nhất.
- **Câu hỏi then chốt:** nếu gán mỗi ô **đúng bằng** khoảng cách đó thì có hợp lệ không? Có: hai ô kề nhau có khoảng cách tới nước chênh nhau tối đa 1. Mỗi ô đã đạt giới hạn trên của chính nó, nên ô cao nhất cũng cao nhất có thể.
- Bài toán tối ưu biến thành bài **tính khoảng cách ngắn nhất tới tập nguồn** trên lưới không trọng số.
- **Ngây thơ:** BFS riêng từ mỗi ô nước rồi lấy min, tốn O((mn)²).
- **Đúng cách:** **BFS đa nguồn**: cho tất cả ô nước vào hàng đợi cùng lúc với độ cao 0. BFS lan ra theo từng "vòng sóng"; ô nào được chạm tới đầu tiên thì khoảng cách đó là nhỏ nhất.

### Kiến thức cần có trước

- BFS trên lưới với 4 hướng: [200. Number of Islands](#p0200).
- Tính chất của BFS: trên đồ thị không trọng số, lần đầu chạm tới một đỉnh là theo đường ngắn nhất.
- Ý tưởng một "siêu nguồn" nối tới mọi nguồn thật, chính là việc đưa mọi nguồn vào hàng đợi ban đầu.

### Ý tưởng và sơ đồ

BFS đa nguồn tương đương với BFS từ một siêu nguồn ảo nối tới mọi ô nước:

```mermaid
flowchart LR
    S(["Siêu nguồn<br/>(ảo)"]) --> W1["Ô nước A<br/>độ cao 0"]
    S --> W2["Ô nước B<br/>độ cao 0"]
    W1 --> L1["Ô kề A<br/>độ cao 1"]
    W2 --> L2["Ô kề B<br/>độ cao 1"]
    L1 --> L3["Vòng tiếp theo<br/>độ cao 2"]
    L2 --> L3
```

Ví dụ lưới 3×3 có nước ở `(0,2)` và `(1,0)`: các vòng sóng lan ra như sau.

```mermaid
flowchart TD
    V0["Vòng 0: (0,2), (1,0) = 0"] --> V1["Vòng 1: (0,1), (1,2), (0,0), (1,1), (2,0) = 1"]
    V1 --> V2["Vòng 2: (2,1), (2,2) = 2"]
    V2 --> R(["Kết quả:<br/>1 1 0<br/>0 1 1<br/>1 2 2"])
```

Mỗi ô chỉ được gán đúng một lần (khi còn là -1), nên không có ô nào bị ghi đè bằng giá trị lớn hơn.

### Các bước giải

1. Tạo lưới `height` toàn -1 (chưa thăm).
2. Mọi ô nước: gán 0 và đưa vào hàng đợi.
3. Lấy từng ô ra; với mỗi ô kề còn -1, gán `height + 1` và đưa vào hàng đợi.
4. Hàng đợi rỗng thì trả về `height`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô vào hàng đợi đúng một lần và xét 4 ô kề.
- **Bộ nhớ:** O(m · n) cho lưới kết quả và hàng đợi.

### Sau bài này bạn nên biết

- Với bài "tối đa hóa dưới ràng buộc chênh lệch kề nhau ≤ 1", hãy tìm **giới hạn trên** của mỗi ô; nếu giới hạn đó tự nó hợp lệ thì đó là đáp án.
- **BFS đa nguồn** = đưa mọi nguồn vào hàng đợi ban đầu; không cần chạy BFS nhiều lần.
- Dùng -1 làm dấu "chưa thăm" để vừa đánh dấu vừa lưu kết quả trên cùng một mảng.
- Trong JS/TS, dùng chỉ số đầu hàng đợi thay cho `shift()` để tránh O(n) mỗi lần lấy ra.

### Bài nâng cao gợi ý

- [542. 01 Matrix](#p0542): gần như cùng bài, khoảng cách từ mỗi ô tới số 0 gần nhất.
- [994. Rotting Oranges](#p0994): BFS đa nguồn, đếm số vòng sóng cần để lan hết.
- [1162. As Far from Land as Possible](#p1162): BFS đa nguồn từ đất, hỏi ô nước xa đất nhất.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1782"></a>1782. Count Pairs Of Nodes

**Độ khó:** Khó · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Graph Theory, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-pairs-of-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/1782-count-pairs-of-nodes/)

### Bài toán hỏi gì

Cho một đa đồ thị vô hướng (có thể có nhiều cạnh song song) với các đỉnh 1..n. Với mỗi cặp đỉnh `a < b`, đếm số cạnh chạm vào `a` hoặc `b`. Với mỗi truy vấn `q`, cho biết có bao nhiêu cặp đỉnh có số đó **lớn hơn hẳn** `q`.

### Cách nghĩ

- **Công thức cho một cặp:** số cạnh chạm `a` hoặc `b` là `deg[a] + deg[b] − shared(a, b)`, trong đó `shared` là số cạnh nối thẳng `a` với `b` (bị đếm hai lần trong tổng bậc). Đây là **nguyên lý bù trừ** quen thuộc.
- **Ngây thơ:** duyệt mọi cặp cho mỗi truy vấn: O(n²) với n = 2·10⁴ là 2·10⁸ cặp mỗi truy vấn, quá chậm.
- **Câu hỏi then chốt: phần nào làm khó?** Nếu không có `shared`, bài chỉ còn "đếm cặp có tổng > q" trên mảng bậc: **sắp xếp + hai con trỏ** giải trong O(n). Còn `shared` chỉ khác 0 với những cặp **có cạnh nối**, mà số cặp như vậy tối đa bằng số cạnh `E`.
- **Tách bài thành hai phần:**
  1. Đếm thô theo `deg[a] + deg[b] > q`, bỏ qua `shared`.
  2. Sửa sai trên các cặp có cạnh nối: cặp nào được đếm ở bước 1 (`deg[a] + deg[b] > q`) nhưng thật ra không đạt (`deg[a] + deg[b] − shared ≤ q`) thì trừ đi 1.
- Đây là mẫu tư duy **"tính xấp xỉ cho số đông, sửa riêng cho số ít ngoại lệ"**: khi ngoại lệ chỉ có O(E) mà toàn bộ là O(n²), hãy đếm theo công thức đơn giản rồi hiệu chỉnh.
- **Hai con trỏ hoạt động thế nào?** Trên mảng bậc đã sắp xếp, nếu `d[lo] + d[hi] > q` thì mọi `lo' ∈ [lo, hi)` ghép với `hi` đều > q (vì `d[lo'] ≥ d[lo]`): cộng `hi − lo` và bỏ `hi`. Ngược lại `d[lo]` quá nhỏ để ghép với bất kỳ ai còn lại: tăng `lo`.

### Kiến thức cần có trước

- Bậc của đỉnh trong đồ thị, đa đồ thị và cạnh song song.
- Sắp xếp + hai con trỏ đếm cặp có tổng vượt ngưỡng (xem [15. 3Sum](02-hai-con-tro.md#p0015), [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167)).
- Bảng băm với khoá là cặp đỉnh `(min, max)`.
- Nguyên lý bù trừ: `|A ∪ B| = |A| + |B| − |A ∩ B|`.

### Ý tưởng và sơ đồ

Ví dụ nhỏ: n = 3, ba cạnh song song nối 1 và 2. Bậc: `deg[1] = 3`, `deg[2] = 3`, `deg[3] = 0`. Truy vấn `q = 3`.

Bước 1, hai con trỏ trên mảng bậc đã sắp xếp `[0, 3, 3]`:

```mermaid
flowchart TD
    S["lo = 0, hi = 2<br/>0 + 3 = 3, không > 3"] -- "tăng lo" --> T["lo = 1, hi = 2<br/>3 + 3 = 6 > 3<br/>cộng hi − lo = 1"]
    T -- "giảm hi" --> U(["lo = hi: dừng<br/>đếm thô = 1"])
```

Bước 2, sửa trên các cặp có cạnh nối:

```mermaid
flowchart LR
    P["Cặp (1, 2), shared = 3"] --> Q1{"deg[1] + deg[2] = 6 > 3?"}
    Q1 -- "Có, đã được đếm" --> Q2{"6 − 3 = 3 ≤ 3?"}
    Q2 -- "Có, thật ra không đạt" --> F["Trừ 1"]
    F --> R(["Đáp án 1 − 1 = 0"])
```

Kiểm tra lại: cặp (1, 2) chỉ chạm 3 cạnh; cặp (1, 3) và (2, 3) cũng chỉ chạm 3 cạnh. Không cặp nào > 3, đúng là 0.

### Các bước giải

1. Tính `deg` và bảng băm `shared[(min(u,v), max(u,v))]` đếm cạnh song song.
2. Sắp xếp mảng bậc.
3. Với mỗi truy vấn `q`:
   - Hai con trỏ đếm số cặp có tổng bậc > `q`.
   - Với mỗi cặp `(u, v)` trong `shared`: nếu `deg[u] + deg[v] > q` và `deg[u] + deg[v] − shared ≤ q` thì trừ 1.
4. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n + Q·(n + E)): sắp xếp một lần, mỗi truy vấn duyệt hai con trỏ O(n) và các cặp có cạnh O(E).
- **Bộ nhớ:** O(n + E) cho bậc và bảng băm.

### Sau bài này bạn nên biết

- **Bù trừ:** số phần tử thuộc A hoặc B bằng tổng trừ phần giao; ở đây phần giao là cạnh nối thẳng hai đỉnh.
- **Đếm thô rồi hiệu chỉnh ngoại lệ:** khi ngoại lệ ít (O(E)) so với toàn bộ (O(n²)), đừng xử lý từng cặp.
- Hai con trỏ đếm cặp có tổng > ngưỡng trong O(n) trên mảng đã sắp xếp (hoặc dùng tìm kiếm nhị phân, O(n log n)).
- Cạnh song song phải gộp theo cặp **không thứ tự**: khoá `(min, max)`; quên điều này sẽ đếm sai `shared`.

### Bài nâng cao gợi ý

- [1615. Maximal Network Rank](#p1615): cùng công thức `deg[a] + deg[b] − shared`, nhưng chỉ cần giá trị lớn nhất.
- [2563. Count the Number of Fair Pairs](08-tim-kiem-nhi-phan.md#p2563): đếm cặp có tổng trong một khoảng bằng sắp xếp + hai con trỏ.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): hai con trỏ ghép cặp nặng nhẹ trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [3186. Maximum Total Damage With Spell Casting](02-hai-con-tro.md#p3186) (Array, Binary Search, Counting, Hash Table, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Counting, Hash Table, Sorting, Two Pointers)
- [1346. Check If N and Its Double Exist](01-mang-va-bang-bam.md#p1346) (Array, Binary Search, Hash Table, Sorting, Two Pointers)

---

## <a id="p1786"></a>1786. Number of Restricted Paths From First to Last Node

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/) · [Lời giải 4 ngôn ngữ](../../medium/1786-number-of-restricted-paths-from-first-to-last-node/)

### Bài toán hỏi gì

Cho đồ thị vô hướng liên thông có trọng số dương, đỉnh 1..n. Gọi `dist(x)` là khoảng cách ngắn nhất từ `x` tới đỉnh `n`. Đếm số đường đi từ đỉnh 1 tới đỉnh `n` mà dọc đường `dist` **giảm hẳn** sau mỗi bước, lấy modulo 10⁹ + 7.

### Cách nghĩ

- **Bài này là hai bài ghép lại.** Nhận ra điều đó là đã giải được một nửa.
- **Phần 1: tính `dist`.** "Khoảng cách ngắn nhất từ mọi đỉnh tới `n`" trên đồ thị vô hướng chính là khoảng cách **từ `n`** tới mọi đỉnh: một lần **Dijkstra** từ `n` (trọng số dương).
- **Phần 2: đếm đường đi.** Ngây thơ là DFS liệt kê mọi đường: số đường có thể bùng nổ theo hàm mũ.
- **Câu hỏi then chốt:** ràng buộc "`dist` giảm hẳn" cho ta điều gì? Chỉ giữ các cạnh đi từ `dist` lớn sang `dist` nhỏ hơn, ta được một **đồ thị có hướng không chu trình (DAG)**: đi mãi mà `dist` cứ giảm thì không thể quay lại chỗ cũ. Và mọi đường trên DAG này đều tự động hợp lệ.
- **Đếm đường trên DAG là quy hoạch động:** `ways[n] = 1`, `ways[u] = Σ ways[v]` với mọi láng giềng `v` có `dist[v] < dist[u]`.
- **Thứ tự tính:** cần `ways[v]` trước `ways[u]` khi `dist[v] < dist[u]`. Vậy chỉ cần xử lý đỉnh theo **`dist` tăng dần**: sắp xếp theo `dist` chính là một thứ tự topo, không cần thuật toán Kahn riêng. (Cũng có thể dùng đệ quy có nhớ từ đỉnh 1.)
- **Bẫy:** `dist` có thể lên tới khoảng 2·10⁹, vượt `int` 32-bit (C# phải dùng `long`); và nhớ lấy modulo khi cộng dồn.

### Kiến thức cần có trước

- Dijkstra với hàng đợi ưu tiên (xem [743. Network Delay Time](#p0743), [1514. Path with Maximum Probability](#p1514)).
- Đếm đường đi trên DAG bằng DP, thứ tự topo.
- Phép cộng modulo.

### Ý tưởng và sơ đồ

Ví dụ: cạnh `1–2 (3)`, `1–3 (3)`, `2–3 (1)`, `1–4 (2)`, `5–2 (2)`, `3–5 (1)`, `5–4 (10)`. Dijkstra từ 5 cho `dist = [1:4, 2:2, 3:1, 4:6, 5:0]`. Chỉ giữ các cạnh đi xuống `dist` nhỏ hơn, ta được DAG:

```mermaid
flowchart LR
    N4["4<br/>dist 6"] --> N1["1<br/>dist 4"]
    N4 --> N5["5<br/>dist 0"]
    N1 --> N2["2<br/>dist 2"]
    N1 --> N3["3<br/>dist 1"]
    N2 --> N3
    N2 --> N5
    N3 --> N5
```

Tính `ways` theo `dist` tăng dần (5, 3, 2, 1):

```mermaid
flowchart TD
    W5["ways[5] = 1"] --> W3["ways[3] = ways[5] = 1"]
    W3 --> W2["ways[2] = ways[3] + ways[5] = 2"]
    W2 --> W1["ways[1] = ways[2] + ways[3] = 3"]
    W1 --> R(["Đáp án 3:<br/>1→2→5, 1→2→3→5, 1→3→5"])
```

Đỉnh 4 có `dist` lớn hơn đỉnh 1 nên không bao giờ nằm trên đường hợp lệ từ 1; ta dừng ngay sau khi tính xong đỉnh 1.

### Các bước giải

1. Dựng danh sách kề hai chiều.
2. Dijkstra từ `n` để có `dist` (kiểu 64-bit).
3. Sắp xếp các đỉnh theo `dist` tăng dần; `ways[n] = 1`.
4. Với mỗi đỉnh `u` theo thứ tự đó: `ways[u] = Σ ways[v]` (mod 10⁹ + 7) trên láng giềng có `dist[v] < dist[u]`. Dừng khi xử lý xong đỉnh 1.
5. Trả về `ways[1]`.

### Độ phức tạp

- **Thời gian:** O((V + E) log V): Dijkstra, cộng sắp xếp O(V log V) và DP O(V + E).
- **Bộ nhớ:** O(V + E).

### Sau bài này bạn nên biết

- Một ràng buộc "giá trị giảm hẳn" dọc đường đi biến đồ thị bất kỳ thành **DAG**, mở đường cho DP.
- **Sắp xếp theo khoá đơn điệu = thứ tự topo** của DAG sinh ra bởi khoá đó.
- Khoảng cách **tới** một đỉnh trên đồ thị vô hướng = khoảng cách **từ** đỉnh đó: chạy Dijkstra một lần từ đích.
- Kết hợp Dijkstra + DP đếm đường là mẫu lặp lại nhiều lần (đếm đường ngắn nhất, đếm đường có điều kiện).

### Bài nâng cao gợi ý

- [1976. Number of Ways to Arrive at Destination](#p1976): đếm số đường **ngắn nhất**, lồng phép đếm ngay trong Dijkstra.
- [329. Longest Increasing Path in a Matrix](#p0329): ràng buộc "tăng hẳn" cũng tạo DAG, giải bằng DP có nhớ.
- [743. Network Delay Time](#p0743): Dijkstra thuần, nền tảng cho phần 1.

### Bài liên quan (cùng tag)

- [1976. Number of Ways to Arrive at Destination](#p1976) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path, Topological Sort)
- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Dynamic Programming, Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p1857"></a>1857. Largest Color Value in a Directed Graph

**Độ khó:** Khó · **Tag:** Hash Table, String, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Counting, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/) · [Lời giải 4 ngôn ngữ](../../hard/1857-largest-color-value-in-a-directed-graph/)

### Bài toán hỏi gì

Mỗi đỉnh của một đồ thị có hướng được tô một màu (một chữ cái thường). Giá trị của một đường đi là số lần xuất hiện của màu xuất hiện nhiều nhất trên đường đó. Hãy tìm giá trị lớn nhất trên mọi đường đi, hoặc trả về -1 nếu đồ thị có chu trình.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi. Số đường đi trong DAG có thể tăng theo cấp số mũ, không khả thi.
- **Câu hỏi đầu tiên:** nếu biết trước màu thắng là `c`, bài toán thành "đường đi có nhiều đỉnh màu `c` nhất", một bài **quy hoạch động trên DAG** quen thuộc: giá trị tại `u` bằng max của các đỉnh cha cộng thêm 1 nếu `u` có màu `c`.
- Nhưng ta không biết màu thắng. **Mấu chốt:** chỉ có 26 màu, nên tính **đồng thời cả 26** bài toán: `best[u][c]` = số đỉnh màu `c` nhiều nhất trên một đường đi kết thúc tại `u`. Đáp án là max của `best[u][màu của u]` trên mọi `u`.
- Công thức cần mọi đỉnh cha xong trước con: đó là **thứ tự tô-pô**. Thuật toán Kahn (BFS theo bậc vào) vừa cho thứ tự, vừa **phát hiện chu trình**: nếu số đỉnh được lấy ra ít hơn `n`, có đỉnh nằm trên (hoặc phía sau) một chu trình, trả về -1.
- Vì sao chỉ cần đường đi **kết thúc** tại `u`? Mọi đường đi đều kết thúc ở đâu đó, nên lấy max trên mọi điểm cuối là đủ.

### Kiến thức cần có trước

- Sắp xếp tô-pô bằng thuật toán Kahn và phát hiện chu trình: [207. Course Schedule](#p0207), [210. Course Schedule II](#p0210).
- Quy hoạch động trên DAG: giá trị của đỉnh tính từ các đỉnh đi vào nó.
- Biểu diễn đồ thị bằng danh sách kề.

### Ý tưởng và sơ đồ

Ví dụ `colors = "abaca"`, cạnh `0→1, 0→2, 2→3, 3→4`. Đỉnh 0, 2, 4 màu `a`, đỉnh 1 màu `b`, đỉnh 3 màu `c`.

```mermaid
flowchart LR
    N0["0 (a)<br/>a=1"] --> N1["1 (b)<br/>a=1, b=1"]
    N0 --> N2["2 (a)<br/>a=2"]
    N2 --> N3["3 (c)<br/>a=2, c=1"]
    N3 --> N4["4 (a)<br/>a=3, c=1"]
```

Mỗi đỉnh mang một bảng 26 số; khi đi theo cạnh, bảng của cha được "đẩy" sang con bằng phép max từng màu, rồi đến lượt con thì cộng 1 cho màu của chính nó. Đáp án là 3 (đường 0→2→3→4 có ba đỉnh màu `a`).

Luồng xử lý của Kahn kèm quy hoạch động:

```mermaid
flowchart TD
    I["Đưa mọi đỉnh bậc vào 0 vào hàng đợi"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Chưa" --> P["Lấy u, seen++<br/>best[u][màu u] += 1<br/>cập nhật đáp án"]
    P --> E["Với mỗi cạnh u → v:<br/>best[v][k] = max(best[v][k], best[u][k])<br/>bậc vào của v giảm 1"]
    E --> Z{"bậc vào v = 0?"}
    Z -- "Có" --> PV["Đưa v vào hàng đợi"] --> Q
    Z -- "Không" --> Q
    Q -- "Rồi" --> C{"seen == n?"}
    C -- "Có" --> R(["Trả về đáp án"])
    C -- "Không" --> F(["Có chu trình: -1"])
```

### Các bước giải

1. Dựng danh sách kề và mảng bậc vào.
2. Đưa các đỉnh bậc vào 0 vào hàng đợi.
3. Lấy `u` ra: đếm `seen`, tăng `best[u][màu của u]`, cập nhật đáp án.
4. Với mỗi cạnh `u → v`: lấy max từng màu từ `u` sang `v`, giảm bậc vào của `v`, đưa `v` vào hàng đợi khi bậc vào về 0.
5. Nếu `seen < n` trả về -1, ngược lại trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(26 · (n + m)), mỗi cạnh đẩy một bảng 26 số.
- **Bộ nhớ:** O(26 · n + m) cho bảng quy hoạch động và danh sách kề.

### Sau bài này bạn nên biết

- Khi một tham số chưa biết (ở đây là màu thắng) chỉ có **ít giá trị**, hãy giải song song cho mọi giá trị thay vì đoán.
- **Kahn = thứ tự tô-pô + kiểm tra chu trình**: đếm số đỉnh được lấy ra là đủ để biết có chu trình hay không, kể cả khuyên `u → u`.
- Quy hoạch động trên DAG luôn cần thứ tự tô-pô (hoặc DFS có ghi nhớ kèm đánh dấu ba trạng thái để bắt chu trình).
- Dùng mảng phẳng `n · 26` thay vì mảng của mảng để tiết kiệm bộ nhớ và chạy nhanh hơn.

### Bài nâng cao gợi ý

- [210. Course Schedule II](#p0210): nền tảng thuật toán Kahn, trả về thứ tự tô-pô.
- [329. Longest Increasing Path in a Matrix](#p0329): quy hoạch động trên DAG ẩn trong lưới.
- [2050. Parallel Courses III](#p2050): quy hoạch động theo thứ tự tô-pô với trọng số thời gian.
- [802. Find Eventual Safe States](#p0802): phân biệt đỉnh nằm trên/dẫn tới chu trình bằng Kahn trên đồ thị ngược.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Directed Acyclic Graph, Dynamic Programming, Graph Theory, Memoization, Topological Sort)
- [2115. Find All Possible Recipes from Given Supplies](#p2115) (Directed Acyclic Graph, Graph Theory, Hash Table, String, Topological Sort)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Dynamic Programming, Hash Table, Memoization, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Dynamic Programming, Hash Table, Memoization, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Dynamic Programming, Hash Table, Memoization, String)
- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913) (Dynamic Programming, Graph Theory, Memoization, Topological Sort)

---

## <a id="p1905"></a>1905. Count Sub Islands

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/count-sub-islands/) · [Lời giải 4 ngôn ngữ](../../medium/1905-count-sub-islands/)

### Bài toán hỏi gì

Có hai lưới nhị phân cùng kích thước, ô 1 là đất. Đếm số hòn đảo (nhóm ô đất liên thông theo bốn hướng) của **lưới thứ hai** mà **mọi ô** của nó cũng là đất trong lưới thứ nhất.

### Cách nghĩ

- **Ngây thơ:** tìm từng đảo trong lưới 1 và từng đảo trong lưới 2, rồi so sánh tập ô xem đảo nào chứa đảo nào. Tốn bộ nhớ và rắc rối.
- **Câu hỏi mở khóa:** điều kiện "đảo B nằm trong một đảo của lưới 1" thực chất là gì? Vì B liên thông, nếu mọi ô của B đều là đất ở lưới 1 thì chúng tự động thuộc **cùng một** đảo của lưới 1. Vậy điều kiện chỉ còn: **không ô nào của B rơi vào nước ở lưới 1**.
- Như vậy chỉ cần duyệt từng đảo của lưới 2 một lần (loang, flood fill) và giữ một cờ "còn hợp lệ".
- **Bẫy quan trọng:** khi gặp một ô xấu, **không được dừng loang sớm**. Nếu dừng, phần còn lại của đảo chưa được đánh dấu và sẽ bị đếm lại như một đảo khác ở lần quét sau.
- Lưới tới 500 × 500 nên đệ quy sâu có thể tràn ngăn xếp: dùng ngăn xếp tường minh (DFS lặp) hoặc hàng đợi (BFS).

### Kiến thức cần có trước

- Đếm đảo bằng loang (DFS/BFS) như [200. Number of Islands](#p0200).
- Đánh dấu đã thăm bằng cách ghi đè lên chính lưới (đổi 1 thành 0).
- Duyệt bốn hướng bằng mảng `dirs`.

### Ý tưởng và sơ đồ

Ví dụ nhỏ: lưới 1 là `[[1, 1, 1, 1]]`, lưới 2 là `[[1, 0, 1, 1]]`. Lưới 2 có hai đảo, cả hai đều nằm trên đất của lưới 1, nên đáp án là 2. Nếu lưới 1 là `[[1, 1, 0, 1]]`, đảo thứ hai `{(0,2), (0,3)}` chạm nước tại `(0,2)` nên không được tính.

Luồng xử lý cho mỗi ô bắt đầu:

```mermaid
flowchart TD
    S["Gặp ô grid2 = 1 chưa thăm"] --> I["inside = true<br/>đánh dấu 0, đẩy vào stack"]
    I --> L{"Stack còn phần tử?"}
    L -- "Có" --> P["Lấy ô (i, j)"]
    P --> Q{"grid1[i][j] = 0?"}
    Q -- "Có" --> B["inside = false<br/>(vẫn loang tiếp)"]
    Q -- "Không" --> N["Đẩy các ô kề còn là 1<br/>và đánh dấu 0"]
    B --> N
    N --> L
    L -- "Không" --> C{"inside?"}
    C -- "Có" --> A(["count += 1"])
    C -- "Không" --> Z(["Bỏ qua đảo này"])
```

Vì sao phải loang hết dù đã thấy ô xấu:

```mermaid
flowchart LR
    X["Đảo B gồm 3 ô<br/>ô đầu đã chạm nước"] -- "Dừng sớm" --> W["2 ô còn lại vẫn là 1<br/>bị đếm lại thành đảo mới"]
    X -- "Loang hết" --> OK["Cả 3 ô thành 0<br/>đảo B bị loại đúng một lần"]
```

### Các bước giải

1. Duyệt mọi ô `(r, c)`; bỏ qua nếu `grid2[r][c] ≠ 1`.
2. Bắt đầu loang bằng stack: đặt `inside = true`, đánh dấu ô xuất phát là 0.
3. Mỗi lần lấy một ô ra: nếu `grid1` tại đó là 0 thì `inside = false`; đẩy các ô kề còn là 1 trong `grid2` (đánh dấu 0 ngay khi đẩy).
4. Khi stack rỗng, nếu `inside` vẫn đúng thì tăng bộ đếm.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được đẩy vào stack tối đa một lần.
- **Bộ nhớ:** O(m · n) cho stack trong trường hợp xấu nhất; dùng lại `grid2` làm mảng đánh dấu.

### Sau bài này bạn nên biết

- Biến điều kiện "chứa trong" thành điều kiện **cục bộ trên từng ô** nhờ tính liên thông.
- Khi loang để **kiểm tra** một tính chất, vẫn phải **loang trọn** thành phần liên thông để không đếm trùng.
- Đánh dấu ô khi **đẩy** vào stack (không phải khi lấy ra) để tránh đẩy một ô nhiều lần.
- Với lưới lớn, ưu tiên DFS lặp hoặc BFS thay vì đệ quy.

### Bài nâng cao gợi ý

- [1254. Number of Closed Islands](#p1254): đếm đảo thỏa điều kiện "không chạm biên", cùng mẫu loang kèm cờ.
- [1020. Number of Enclaves](#p1020): loang từ biên để loại các ô thoát ra được.
- [695. Max Area of Island](#p0695): loang và tích lũy thêm thông tin (diện tích) cho mỗi đảo.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1926"></a>1926. Nearest Exit from Entrance in Maze

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/) · [Lời giải 4 ngôn ngữ](../../medium/1926-nearest-exit-from-entrance-in-maze/)

### Bài toán hỏi gì

Mê cung là lưới gồm ô trống `.` và tường `+`. Từ ô lối vào, tìm số bước ít nhất để tới một ô trống nằm trên **viền** lưới (không tính chính ô lối vào). Không tới được thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** DFS thử mọi đường đi rồi lấy đường ngắn nhất: số đường đi có thể bùng nổ theo cấp số mũ, và DFS không cho ra khoảng cách ngắn nhất một cách tự nhiên.
- **Câu hỏi mở khóa:** mọi bước có **cùng chi phí** (1). Trong đồ thị không trọng số, **BFS** duyệt các ô theo thứ tự khoảng cách tăng dần: mọi ô cách 1 bước, rồi mọi ô cách 2 bước, ...
- Vì thế ô viền **đầu tiên** BFS phát hiện chính là lối ra gần nhất; có thể dừng ngay, không cần duyệt hết.
- **Bẫy:** lối vào có thể nằm trên viền nhưng không được tính là lối ra. Đánh dấu lối vào là "đã thăm" ngay từ đầu, và chỉ kiểm tra điều kiện viền trên các ô **hàng xóm** mới phát hiện.

### Kiến thức cần có trước

- BFS trên lưới với hàng đợi và mảng đánh dấu, như trong [200. Number of Islands](#p0200).
- Đường đi ngắn nhất trên đồ thị không trọng số.

### Ý tưởng và sơ đồ

Mê cung mẫu 3 × 4, lối vào ở `(1, 2)`:

```mermaid
flowchart TD
    E["Lối vào (1, 2)<br/>khoảng cách 0"] --> U["(0, 2): ô trống trên viền"]
    E --> L["(1, 1): ô trống, chưa ở viền"]
    U --> R(["Phát hiện lối ra ở khoảng cách 1"])
```

Vòng lặp BFS tổng quát:

```mermaid
flowchart TD
    S["Đánh dấu lối vào, đưa (r, c, 0) vào hàng đợi"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Có" --> F(["Trả về -1"])
    Q -- "Không" --> P["Lấy (r, c, d) ra"]
    P --> NB["Xét 4 hàng xóm trống, chưa thăm"]
    NB --> B{"Hàng xóm nằm trên viền?"}
    B -- "Có" --> A(["Trả về d + 1"])
    B -- "Không" --> M["Đánh dấu, đưa (hàng xóm, d + 1) vào hàng đợi"]
    M --> Q
```

### Các bước giải

1. Đánh dấu lối vào đã thăm, đưa nó vào hàng đợi với khoảng cách 0.
2. Lấy một ô ra, xét bốn hàng xóm; bỏ qua ô ngoài lưới, ô tường, ô đã thăm.
3. Nếu hàng xóm nằm trên viền, trả về khoảng cách hiện tại cộng 1.
4. Ngược lại, đánh dấu và đưa vào hàng đợi với khoảng cách cộng 1.
5. Hàng đợi rỗng mà chưa thấy lối ra thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô vào hàng đợi tối đa một lần.
- **Bộ nhớ:** O(m · n) cho mảng đánh dấu và hàng đợi.

### Sau bài này bạn nên biết

- **Đồ thị không trọng số + đường ngắn nhất = BFS**; ô mục tiêu đầu tiên được phát hiện là gần nhất.
- **Đánh dấu khi đưa vào hàng đợi**, không phải khi lấy ra, để mỗi ô chỉ vào hàng đợi một lần.
- Đọc kỹ điều kiện đặc biệt: ở đây lối vào trên viền không phải lối ra.
- Trong JS, dùng chỉ số `head` thay cho `shift()` để hàng đợi chạy O(1).

### Bài nâng cao gợi ý

- [1091. Shortest Path in Binary Matrix](#p1091): BFS đường ngắn nhất với 8 hướng.
- [994. Rotting Oranges](#p0994): BFS đa nguồn theo từng lớp thời gian.
- [542. 01 Matrix](#p0542): BFS đa nguồn tính khoảng cách cho mọi ô.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): BFS với trạng thái mở rộng (vị trí, số tường còn được phá).

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Matrix)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Matrix)

---

## <a id="p1970"></a>1970. Last Day Where You Can Still Cross

**Độ khó:** Khó · **Tag:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/last-day-where-you-can-still-cross/) · [Lời giải 4 ngôn ngữ](../../hard/1970-last-day-where-you-can-still-cross/)

### Bài toán hỏi gì

Một lưới ban đầu toàn đất liền; mỗi ngày có thêm một ô (theo thứ tự cho trước) bị ngập nước. Tìm ngày cuối cùng mà vẫn còn đi được trên đất, theo bốn hướng, từ một ô nào đó ở hàng trên cùng xuống một ô nào đó ở hàng dưới cùng.

### Cách nghĩ

- **Ngây thơ:** mỗi ngày chạy một BFS kiểm tra có đường đi không. Có tới `r · c` ngày, mỗi BFS O(r · c), tổng O((rc)²): quá chậm với `r · c` tới 2 · 10^4.
- **Quan sát 1, tính đơn điệu:** nước chỉ tăng, đất chỉ giảm. Nếu ngày `d` đã không qua được thì mọi ngày sau cũng không. Đáp án là "ranh giới" giữa đúng và sai ⇒ **tìm kiếm nhị phân theo ngày**, mỗi lần kiểm tra bằng BFS: O(rc · log(rc)). Đây đã là một lời giải tốt.
- **Quan sát 2, đảo ngược thời gian:** Union-Find giỏi **gộp** vùng, nhưng không biết **tách** vùng. Thao tác "ngập một ô" là tách, khó. Nhưng nếu chạy ngược từ ngày cuối, mỗi bước là "rút nước một ô", tức là **thêm đất**, tức là **gộp**. Đúng sở trường của Union-Find.
- **Mẹo nút ảo:** thay vì hỏi "có ô hàng trên nào nối với ô hàng dưới nào", thêm hai nút ảo `top` và `bottom`. Mọi ô đất ở hàng đầu nối với `top`, mọi ô đất ở hàng cuối nối với `bottom`. Câu hỏi thu về **một** phép `find(top) == find(bottom)`.
- Khi khôi phục `cells[d]` (chỉ số từ 0), lưới đúng bằng trạng thái của ngày `d` (lúc mới ngập `d` ô đầu). Lần đầu tiên `top` và `bottom` nối nhau khi đi ngược, `d` chính là đáp án.

### Kiến thức cần có trước

- Union-Find với nén đường đi: [1971. Find if Path Exists in Graph](#p1971).
- Duyệt lưới bốn hướng, BFS/DFS trên ma trận: [200. Number of Islands](#p0200).
- Tìm kiếm nhị phân trên đáp án (cách thay thế).

### Ý tưởng và sơ đồ

Ví dụ lưới 2 × 2, các ô ngập theo thứ tự `(1,1), (2,1), (1,2), (2,2)`. Đi ngược thời gian:

```mermaid
flowchart TD
    S["Ngày 4: toàn nước"] --> A["Khôi phục (2,2), chỉ số 3<br/>nối với bottom<br/>top và bottom chưa nối"]
    A --> B["Khôi phục (1,2), chỉ số 2<br/>nối với top và với (2,2)"]
    B --> R(["top nối bottom ⇒ đáp án 2"])
```

Hai nút ảo biến câu hỏi "nhiều điểm đầu, nhiều điểm cuối" thành câu hỏi một cặp:

```mermaid
flowchart LR
    TOP(["top ảo"]) --- R1["ô đất hàng 1"]
    TOP --- R2["ô đất hàng 1"]
    R1 --- M["các ô đất ở giữa"]
    M --- B1["ô đất hàng cuối"]
    B1 --- BOT(["bottom ảo"])
    R2 -.- X["vùng cô lập"]
```

Ngược lại, nếu dùng tìm kiếm nhị phân: chọn ngày `mid`, ngập `mid` ô đầu tiên, BFS từ hàng trên; nếu tới được hàng dưới thì đáp án ≥ `mid`, không thì < `mid`.

### Các bước giải

1. Tạo Union-Find cho `row · col` ô cùng hai nút `top`, `bottom`; mảng `land` toàn false.
2. Duyệt `d` từ `n - 1` về 0: đánh dấu ô `cells[d]` là đất.
3. Nếu ô ở hàng đầu thì gộp với `top`; ở hàng cuối thì gộp với `bottom`; gộp với mọi ô kề đã là đất.
4. Nếu `find(top) == find(bottom)` thì trả về `d`.

### Độ phức tạp

- **Thời gian:** O(rc · α(rc)), mỗi ô được thêm một lần với tối đa bốn phép gộp.
- **Bộ nhớ:** O(rc) cho mảng cha và mảng đánh dấu đất.

### Sau bài này bạn nên biết

- **Union-Find chỉ gộp, không tách.** Khi bài toán "xóa dần", hãy thử **đảo ngược thời gian** để biến xóa thành thêm.
- **Nút ảo** (siêu nguồn, siêu đích) gom nhiều điểm đầu/cuối thành một, rất hay gặp trong bài lưới và đồ thị.
- Tính đơn điệu theo thời gian ⇒ luôn có phương án dự phòng là tìm kiếm nhị phân trên đáp án.
- Bẫy: tọa độ đề cho bắt đầu từ 1; quy đổi chỉ số ngày cẩn thận (ô thứ `d` ngập vào ngày `d + 1`).

### Bài nâng cao gợi ý

- [803. Bricks Falling When Hit](#p0803): cùng kỹ thuật đảo ngược thời gian với Union-Find và nút ảo "trần nhà".
- [778. Swim in Rising Water](#p0778): lưới theo thời gian, giải được bằng tìm nhị phân, Dijkstra hoặc Union-Find.
- [1631. Path With Minimum Effort](#p1631): tìm nhị phân trên đáp án kết hợp BFS, hoặc Union-Find theo cạnh tăng dần.
- [200. Number of Islands](#p0200): nền tảng về vùng liên thông trên lưới.

### Bài liên quan (cùng tag)

- [778. Swim in Rising Water](#p0778) (Array, Binary Search, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [1631. Path With Minimum Effort](#p1631) (Array, Binary Search, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p1971"></a>1971. Find if Path Exists in Graph

**Độ khó:** Dễ · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-if-path-exists-in-graph/) · [Lời giải 4 ngôn ngữ](../../easy/1971-find-if-path-exists-in-graph/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng với các đỉnh `0..n-1` dưới dạng danh sách cạnh. Hỏi hai đỉnh `source` và `destination` có nằm trong cùng một thành phần liên thông hay không.

### Cách nghĩ

- Đề không cần **đường đi cụ thể**, chỉ hỏi "có tới được không". Đó là câu hỏi về **tính liên thông**.
- **Cách 1, duyệt đồ thị:** dựng danh sách kề, chạy BFS hoặc DFS từ `source`, dừng khi gặp `destination`. O(n + E), hoàn toàn ổn. Lưu ý với n tới 2 · 10^5, DFS đệ quy có thể tràn ngăn xếp: nên dùng ngăn xếp tự quản hoặc BFS.
- **Cách 2, Union-Find:** mỗi cạnh nói "hai đỉnh này cùng nhóm". Gộp nhóm cho mọi cạnh, cuối cùng hỏi hai đỉnh có chung gốc không. Không cần dựng danh sách kề, không cần hàng đợi, mã ngắn và không lo tràn ngăn xếp.
- Chọn cách nào? Nếu chỉ hỏi liên thông một lần, cả hai như nhau. Union-Find tỏa sáng khi **cạnh được thêm dần** và câu hỏi liên thông xen kẽ, hoặc khi phải trả lời **nhiều** cặp. Lời giải của repo dùng Union-Find để luyện cấu trúc này.

### Kiến thức cần có trước

- Biểu diễn đồ thị: danh sách cạnh, danh sách kề.
- BFS/DFS cơ bản.
- Union-Find (disjoint set union) với nén đường đi.

### Ý tưởng và sơ đồ

Với `n = 6`, cạnh `[0,1], [0,2], [3,5], [5,4], [4,3]`, hỏi `0` và `5`:

```mermaid
flowchart LR
    subgraph G1["Nhóm của 0"]
        N0["0"] --- N1["1"]
        N0 --- N2["2"]
    end
    subgraph G2["Nhóm của 3"]
        N3["3"] --- N5["5"]
        N5 --- N4["4"]
        N4 --- N3
    end
    G1 -.- Q{"0 và 5 chung gốc?"}
    G2 -.- Q
    Q --> R(["Không: false"])
```

Hai thao tác của Union-Find:

```mermaid
flowchart TD
    E["Cạnh (u, v)"] --> F["ru = find(u), rv = find(v)<br/>find: đi theo cha tới gốc,<br/>vừa đi vừa rút ngắn đường"]
    F --> Q{"ru khác rv?"}
    Q -- "Có" --> U["parent[ru] = rv<br/>(gộp hai nhóm)"]
    Q -- "Không" --> S["Đã cùng nhóm, bỏ qua"]
    U --> NX["Cạnh kế tiếp"]
    S --> NX
    NX --> FIN(["Cuối cùng: so sánh find(source) và find(destination)"])
```

### Các bước giải

1. Khởi tạo `parent[i] = i` cho mọi đỉnh.
2. Với mỗi cạnh `(u, v)`: tìm gốc hai đầu, nếu khác nhau thì nối gốc này vào gốc kia.
3. Trả về `find(source) == find(destination)`.

### Độ phức tạp

- **Thời gian:** O((n + E) · α(n)) với nén đường đi, gần như tuyến tính.
- **Bộ nhớ:** O(n) cho mảng cha.

### Sau bài này bạn nên biết

- Câu hỏi "có tới được không" trong đồ thị vô hướng = câu hỏi liên thông ⇒ BFS/DFS hoặc Union-Find.
- Khuôn mẫu Union-Find: `find` có nén đường đi (hoặc path halving như ở đây), `union` nối gốc vào gốc. Thêm hợp nhất theo hạng/kích thước nếu muốn bảo đảm chặt hơn.
- Bẫy: `source == destination` luôn là true kể cả khi không có cạnh nào; DFS đệ quy trên đồ thị lớn dễ tràn ngăn xếp.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm số thành phần liên thông, cùng Union-Find.
- [684. Redundant Connection](#p0684): tìm cạnh tạo chu trình đầu tiên, đúng lúc `union` gặp hai đỉnh đã chung gốc.
- [1319. Number of Operations to Make Network Connected](#p1319): đếm nhóm và cạnh thừa để nối mạng.
- [1970. Last Day Where You Can Still Cross](#p1970): Union-Find trên lưới kết hợp đảo ngược thời gian.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p1976"></a>1976. Number of Ways to Arrive at Destination

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Graph Theory, Topological Sort, Shortest Path, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) · [Lời giải 4 ngôn ngữ](../../medium/1976-number-of-ways-to-arrive-at-destination/)

### Bài toán hỏi gì

Có `n` giao lộ nối bằng các con đường hai chiều, mỗi đường mất một thời gian dương. Hãy đếm xem có bao nhiêu lộ trình khác nhau đi từ giao lộ `0` tới giao lộ `n − 1` với **tổng thời gian nhỏ nhất**, lấy kết quả modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi đơn từ `0` tới `n − 1`, tính độ dài, đếm những đường ngắn nhất. Số đường đi đơn tăng theo cấp số mũ nên không khả thi.
- **Tách thành hai câu hỏi:** "khoảng cách ngắn nhất là bao nhiêu?" (Dijkstra trả lời được) và "có bao nhiêu cách đạt khoảng cách đó?". Câu thứ hai mang dáng dấp quy hoạch động: số cách tới `v` bằng tổng số cách tới các đỉnh `u` đứng **ngay trước** `v` trên một đường ngắn nhất, tức các cạnh thỏa `dist[u] + w = dist[v]`.
- **Thứ tự tính là chìa khóa:** DP chỉ đúng khi `ways[u]` đã chốt trước lúc cộng vào `ways[v]`. Các cạnh "chặt" (`dist[u] + w = dist[v]`) tạo thành một đồ thị có hướng không chu trình, và vì trọng số dương nên `dist[u] < dist[v]`. Dijkstra lấy đỉnh ra theo khoảng cách tăng dần, tức chính là một **thứ tự topo** của DAG này. Vậy có thể đếm ngay trong lúc chạy Dijkstra.
- **Quy tắc cập nhật** khi xét cạnh `u → v` từ đỉnh `u` vừa chốt:
  - tìm được đường **ngắn hơn hẳn**: mọi cách cũ tới `v` không còn là ngắn nhất, nên `ways[v] = ways[u]`;
  - tìm được đường **bằng** khoảng cách hiện tại: thêm các cách đi qua `u`, nên `ways[v] += ways[u]`.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên, kỹ thuật bỏ qua phần tử "cũ" (`d > dist[u]`), như trong [743. Network Delay Time](#p0743).
- Ý tưởng DP đếm đường đi trên DAG theo thứ tự topo.
- Phép cộng modulo; dùng số nguyên 64-bit cho khoảng cách (có thể tới khoảng `2·10^11`).

### Ý tưởng và sơ đồ

Ví dụ nhỏ: bốn đỉnh, các cạnh `0–1 (1)`, `0–2 (1)`, `1–3 (1)`, `2–3 (1)`. Có hai đường ngắn nhất độ dài 2 tới đỉnh 3.

```mermaid
flowchart LR
    N0["Đỉnh 0<br/>dist = 0, ways = 1"] -- "w = 1" --> N1["Đỉnh 1<br/>dist = 1, ways = 1"]
    N0 -- "w = 1" --> N2["Đỉnh 2<br/>dist = 1, ways = 1"]
    N1 -- "w = 1" --> N3["Đỉnh 3<br/>dist = 2, ways = 1 + 1 = 2"]
    N2 -- "w = 1" --> N3
```

Khi đỉnh 1 được lấy ra, đỉnh 3 nhận `dist = 2`, `ways = 1`. Khi đỉnh 2 được lấy ra, đường qua 2 cũng dài đúng 2, nên `ways[3]` tăng thành 2. Logic xử lý một cạnh:

```mermaid
flowchart TD
    P["Lấy (d, u) nhỏ nhất khỏi heap"] --> S{"d > dist[u]?"}
    S -- "Có: mục cũ" --> P
    S -- "Không" --> E["Với mỗi cạnh u → v, trọng số w<br/>nd = d + w"]
    E --> C{"So sánh nd với dist[v]"}
    C -- "nd < dist[v]" --> A["dist[v] = nd<br/>ways[v] = ways[u]<br/>đẩy (nd, v) vào heap"]
    C -- "nd = dist[v]" --> B["ways[v] += ways[u] (mod)"]
    C -- "nd > dist[v]" --> K["Bỏ qua"]
```

### Các bước giải

1. Dựng danh sách kề cho đồ thị vô hướng.
2. Khởi tạo `dist` bằng vô cực, `ways` bằng 0; đặt `dist[0] = 0`, `ways[0] = 1`, đẩy `(0, 0)` vào heap.
3. Lặp: lấy `(d, u)`; nếu `d > dist[u]` thì bỏ qua.
4. Với mỗi láng giềng, cập nhật theo hai quy tắc ở trên.
5. Trả về `ways[n − 1]`.

### Độ phức tạp

- **Thời gian:** O((n + E) log E), chi phí của Dijkstra với heap nhị phân; phần đếm chỉ thêm O(1) mỗi cạnh.
- **Bộ nhớ:** O(n + E) cho danh sách kề, heap và hai mảng.

### Sau bài này bạn nên biết

- Mẫu **"Dijkstra + đếm"**: mang thêm thông tin phụ (số cách, số cạnh, giá trị tốt thứ hai...) đi kèm khoảng cách. Thứ tự lấy đỉnh của Dijkstra là thứ tự topo của DAG các đường ngắn nhất.
- Phân biệt rõ hai trường hợp "ngắn hơn" (ghi đè) và "bằng" (cộng dồn). Quên ghi đè là lỗi kinh điển cho kết quả quá lớn.
- Mẹo này chỉ đúng với trọng số **dương**; với cạnh trọng số 0 có thể sinh chu trình độ dài 0 và số đường đi trở nên vô hạn.
- Khoảng cách có thể vượt giới hạn `int` 32-bit: dùng `long` trong C#, Java.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra thuần, nền tảng để luyện trước.
- [1786. Number of Restricted Paths From First to Last Node](#p1786): chạy Dijkstra rồi đếm đường đi trên DAG theo khoảng cách, rất gần bài này.
- [2045. Second Minimum Time to Reach Destination](#p2045): giữ thêm giá trị tốt thứ hai cho mỗi đỉnh thay vì số cách.
- [787. Cheapest Flights Within K Stops](#p0787): đường đi ngắn nhất có thêm ràng buộc số chặng.

### Bài liên quan (cùng tag)

- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path, Topological Sort)
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory, Shortest Path)
- [329. Longest Increasing Path in a Matrix](#p0329) (Dynamic Programming, Graph Theory, Topological Sort)
- [743. Network Delay Time](#p0743) (Dijkstra's Algorithm, Graph Theory, Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Dynamic Programming, Graph Theory, Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Shortest Path)

---

## <a id="p1992"></a>1992. Find All Groups of Farmland

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-groups-of-farmland/) · [Lời giải 4 ngôn ngữ](../../medium/1992-find-all-groups-of-farmland/)

### Bài toán hỏi gì

Cho một lưới 0/1, trong đó các ô 1 (đất trồng) luôn gom thành những **hình chữ nhật đặc**, và hai hình chữ nhật không bao giờ chạm nhau theo cạnh. Hãy liệt kê mọi hình chữ nhật bằng tọa độ góc trên-trái và góc dưới-phải, theo thứ tự bất kỳ.

### Cách nghĩ

- **Phản xạ đầu tiên:** đây trông như bài đếm đảo ([200. Number of Islands](#p0200)): gặp ô 1 chưa thăm thì loang DFS/BFS, vừa loang vừa ghi lại hàng/cột nhỏ nhất và lớn nhất. Cách này đúng, O(m·n), nhưng phải có mảng đánh dấu (hoặc sửa lưới) và ngăn xếp.
- **Câu hỏi mở khóa:** đề cho thêm một điều kiện rất mạnh: mỗi nhóm là **hình chữ nhật đặc**. Vậy ta có thật sự cần loang không? Một hình chữ nhật được xác định hoàn toàn bởi góc trên-trái và hai cạnh của nó.
- **Nhận diện góc trên-trái:** ô `(i, j)` là góc trên-trái khi nó là 1, ô ngay phía trên **không** là 1 và ô ngay bên trái **không** là 1. Mọi ô khác của hình chữ nhật đều có hàng xóm 1 ở trên hoặc bên trái, nên mỗi nhóm chỉ được "bắt" đúng một lần.
- Từ góc đó, đi xuống theo cột đến khi hết 1 để có hàng cuối, đi sang phải theo hàng đến khi hết 1 để có cột cuối. Không cần đánh dấu gì cả.
- Bài học: **đọc kỹ ràng buộc hình học**. Khi đề hứa hình dạng đặc biệt, thuật toán tổng quát (loang) có thể thay bằng một phép kiểm tra cục bộ.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng/cột và xử lý biên (hàng 0, cột 0).
- Loang DFS/BFS trên lưới, như [200. Number of Islands](#p0200) (để so sánh với cách tối ưu ở đây).

### Ý tưởng và sơ đồ

Lưới ví dụ (dấu `#` là đất):

```
# . .
. # #
. # #
```

Chỉ có hai ô thỏa điều kiện "góc": `(0,0)` và `(1,1)`. Ô `(1,2)` có hàng xóm trái là 1, ô `(2,1)` có hàng xóm trên là 1, nên bị bỏ qua.

```mermaid
flowchart TD
    C["Xét ô (i, j)"] --> Q1{"land[i][j] = 1?"}
    Q1 -- "Không" --> N(["Bỏ qua"])
    Q1 -- "Có" --> Q2{"Ô trên là 0 hoặc ngoài lưới<br/>VÀ ô trái là 0 hoặc ngoài lưới?"}
    Q2 -- "Không" --> N
    Q2 -- "Có: đây là góc trên-trái" --> W["Đi xuống: r tăng khi land[r+1][j] = 1<br/>Đi phải: c tăng khi land[i][c+1] = 1"]
    W --> R(["Ghi [i, j, r, c]"])
```

Vết chạy trên ví dụ:

```mermaid
flowchart LR
    A["(0,0): góc<br/>xuống: dừng ngay<br/>phải: dừng ngay"] --> B["ghi [0,0,0,0]"]
    B --> C2["(1,1): góc<br/>xuống tới hàng 2<br/>phải tới cột 2"]
    C2 --> D["ghi [1,1,2,2]"]
    D --> E["các ô 1 còn lại:<br/>có hàng xóm 1 ở trên/trái, bỏ qua"]
```

### Các bước giải

1. Duyệt mọi ô `(i, j)` theo hàng.
2. Nếu ô là 1, ô trên (nếu có) là 0 và ô trái (nếu có) là 0, thì đây là góc trên-trái.
3. Tăng `r` từ `i` khi ô bên dưới cùng cột vẫn là 1; tăng `c` từ `j` khi ô bên phải cùng hàng vẫn là 1.
4. Thêm `[i, j, r, c]` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(m·n): mỗi ô kiểm tra một lần; các bước đi xuống/sang phải chỉ chạy dọc hai cạnh của mỗi hình chữ nhật, tổng cộng không vượt quá số ô.
- **Bộ nhớ:** O(1) ngoài mảng kết quả, không cần mảng đánh dấu hay ngăn xếp.

### Sau bài này bạn nên biết

- **Mẫu "nhận diện điểm bắt đầu duy nhất":** khi mỗi đối tượng có một điểm đặc trưng (góc trên-trái, đầu dãy, nút gốc), chỉ xử lý tại điểm đó để tránh đếm trùng mà không cần đánh dấu.
- Loang DFS/BFS vẫn là lời giải an toàn khi hình dạng bất kỳ; tối ưu ở đây chỉ đúng vì đề hứa hình chữ nhật đặc.
- Cẩn thận biên: ô ở hàng 0 không có hàng xóm trên, ô ở cột 0 không có hàng xóm trái; hãy coi "ngoài lưới" như ô 0.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): đếm vùng liên thông có hình dạng bất kỳ, phải loang thật sự.
- [695. Max Area of Island](#p0695): loang và tính diện tích từng vùng.
- [1254. Number of Closed Islands](#p1254): loang có thêm điều kiện về biên của lưới.
- [1905. Count Sub Islands](#p1905): so khớp vùng liên thông giữa hai lưới.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](12-ma-tran-khoang-mo-phong.md#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p2039"></a>2039. The Time When the Network Becomes Idle

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/) · [Lời giải 4 ngôn ngữ](../../medium/2039-the-time-when-the-network-becomes-idle/)

### Bài toán hỏi gì

Máy chủ 0 là máy chủ chính; mỗi máy chủ khác gửi một tin nhắn tới nó lúc thời điểm 0, tin đi theo đường ngắn nhất (mỗi cạnh mất 1 giây) và được trả lời ngược lại theo cùng cách. Khi chưa nhận được phản hồi, máy chủ `i` gửi lại mỗi `patience[i]` giây. Tìm giây đầu tiên mà mạng không còn tin nhắn nào đang di chuyển.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây, theo dõi mọi tin nhắn trên mạng: số tin nhắn và số giây đều có thể rất lớn.
- **Quan sát 1: các máy chủ độc lập.** Tin của máy này không làm chậm tin của máy khác. Vậy chỉ cần tính "thời điểm tin cuối cùng của máy `i` về tới nơi", rồi lấy max.
- **Quan sát 2: mọi thứ phụ thuộc vào khoảng cách.** Tin đi theo đường ngắn nhất trên đồ thị **không trọng số**, nên khoảng cách `d` từ máy 0 tới mọi máy tìm được bằng **một lần BFS** từ máy 0 (ngược chiều cũng như nhau vì đồ thị vô hướng).
- **Quan sát 3: tính bằng công thức thay vì mô phỏng.** Với máy có khoảng cách `d` và kiên nhẫn `p`:
  - Phản hồi đầu tiên về lúc `rtt = 2d`.
  - Các lần gửi lại xảy ra ở `p, 2p, 3p, ...` **trước** thời điểm `rtt` (gửi đúng lúc nhận phản hồi thì không gửi nữa). Lần gửi cuối là `((rtt - 1) // p) * p`.
  - Tin cuối cùng đó về lúc `last + rtt`.
- Đáp án là max các thời điểm đó **cộng 1**, vì đề hỏi giây đầu tiên mạng rảnh.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS tìm đường ngắn nhất trên đồ thị không trọng số.
- Phép chia nguyên để đếm số bội của `p` nhỏ hơn một số.

### Ý tưởng và sơ đồ

Toàn bộ lời giải:

```mermaid
flowchart TD
    G["Danh sách kề từ edges"] --> B["BFS từ máy 0<br/>được dist[i]"]
    B --> F["Với mỗi máy i ≥ 1:<br/>rtt = 2·dist[i]<br/>last = ((rtt - 1) // p) · p"]
    F --> M["finish = last + rtt"]
    M --> R(["Đáp án = max(finish) + 1"])
```

Dòng thời gian của một máy có `d = 2` (rtt = 4) và `p = 1`:

```mermaid
flowchart LR
    T0["t = 0: gửi lần 1"] --> T1["t = 1: gửi lại"]
    T1 --> T2["t = 2: gửi lại"]
    T2 --> T3["t = 3: gửi lại<br/>(lần cuối, vì 3 < 4)"]
    T3 --> T4["t = 4: phản hồi đầu về<br/>ngừng gửi"]
    T4 --> T7["t = 7: phản hồi của lần gửi lúc 3 về"]
    T7 --> I(["Máy này rảnh từ t = 8"])
```

Công thức cho đúng: `last = (4 - 1) // 1 · 1 = 3`, `finish = 3 + 4 = 7`. Nếu `p ≥ rtt` thì `last = 0`: máy chỉ gửi đúng một lần.

### Các bước giải

1. Dựng danh sách kề từ `edges`.
2. BFS từ máy 0, lưu `dist` của mọi máy.
3. Với mỗi máy `i ≥ 1`: `rtt = 2·dist[i]`, `last = (rtt - 1) // patience[i] · patience[i]`, cập nhật `latest = max(latest, last + rtt)`.
4. Trả về `latest + 1`.

### Độ phức tạp

- **Thời gian:** O(n + E), BFS và một lượt duyệt các máy.
- **Bộ nhớ:** O(n + E) cho đồ thị, mảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Đồ thị **không trọng số** + đường ngắn nhất từ một nguồn: luôn nghĩ tới BFS, không cần Dijkstra.
- Khi các thực thể **độc lập**, tính riêng từng cái rồi lấy max/tổng; đừng mô phỏng cả hệ thống.
- Thay mô phỏng theo thời gian bằng **công thức đóng**; chú ý dấu "nhỏ hơn nghiêm ngặt" dẫn tới `rtt - 1` trong phép chia.
- Đừng quên `+ 1` ở cuối: đề hỏi giây đầu tiên rảnh, không phải giây tin cuối cùng về.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): thời gian tín hiệu lan khắp mạng khi cạnh có trọng số, dùng Dijkstra.
- [994. Rotting Oranges](#p0994): BFS nhiều nguồn, đáp án là thời điểm lan tới ô xa nhất.
- [1091. Shortest Path in Binary Matrix](#p1091): BFS đường ngắn nhất trên lưới.
- [1162. As Far from Land as Possible](#p1162): BFS nhiều nguồn để tìm khoảng cách lớn nhất.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Graph Theory)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Graph Theory)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Graph Theory)
- [1298. Maximum Candies You Can Get from Boxes](#p1298) (Array, Breadth-First Search, Graph Theory)
- [1311. Get Watched Videos by Your Friends](#p1311) (Array, Breadth-First Search, Graph Theory)

---

## <a id="p2045"></a>2045. Second Minimum Time to Reach Destination

**Độ khó:** Khó · **Tag:** Breadth-First Search, Graph Theory, Shortest Path, Dijkstra's Algorithm, K Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/second-minimum-time-to-reach-destination/) · [Lời giải 4 ngôn ngữ](../../hard/2045-second-minimum-time-to-reach-destination/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng liên thông, mọi cạnh tốn cùng một khoảng thời gian `time`. Mỗi đỉnh có đèn giao thông, tất cả đổi màu cùng lúc mỗi `change` phút, bắt đầu bằng xanh; chỉ được rời đỉnh khi đèn xanh, gặp đèn đỏ phải đứng chờ. Được phép đi lại đỉnh và cạnh cũ. Xuất phát từ đỉnh 1 lúc 0, hãy tìm thời điểm đến đỉnh `n` nhỏ nhất mà **lớn hơn ngặt** thời điểm đến sớm nhất.

### Cách nghĩ

- **Ngây thơ:** chạy Dijkstra trên trạng thái (đỉnh, thời điểm) và giữ hai thời điểm tốt nhất mỗi đỉnh. Làm được, nhưng phải xử lý chờ đèn trong lúc tìm đường, khá rối.
- **Quan sát then chốt:** đèn ở mọi đỉnh đổi **đồng bộ** và chỉ phụ thuộc vào đồng hồ; mọi cạnh tốn **như nhau**. Vậy thời điểm đến chỉ phụ thuộc vào **số cạnh** đã đi, không phụ thuộc đi qua đỉnh nào. Hơn nữa, đi thêm một cạnh luôn làm thời điểm đến tăng ngặt. Thời gian đến là một hàm tăng ngặt của số cạnh.
- **Bài toán được rút gọn:** tìm **số cạnh nhỏ thứ hai (khác nhau)** của một đường đi (được lặp đỉnh) từ 1 đến `n`, rồi quy đổi ra thời gian.
- **Tìm số cạnh nhỏ thứ hai:** đồ thị không trọng số nên dùng **BFS**, nhưng mỗi đỉnh lưu hai giá trị: `first[v]` (khoảng cách ngắn nhất) và `second[v]` (khoảng cách nhỏ nhất lớn hơn ngặt `first[v]`). Một đỉnh được đưa vào hàng đợi tối đa hai lần, nên vẫn tuyến tính.
- **Đáp án luôn tồn tại:** đi tới rồi quay lại một cạnh cho `first + 2`. Nhưng có thể tốt hơn: nếu gần đó có chu trình độ dài lẻ thì đạt được `first + 1`. BFS tự lo cả hai trường hợp.
- **Quy đổi ra thời gian:** mô phỏng từng cạnh. Trước khi đi, nếu `(t / change)` là số lẻ thì đang đỏ, chờ đến bội số tiếp theo của `change`; sau đó cộng `time`.

### Kiến thức cần có trước

- BFS trên đồ thị không trọng số để tìm đường ngắn nhất, như [127. Word Ladder](#p0127).
- Ý tưởng "giữ k giá trị tốt nhất mỗi đỉnh" của bài toán k đường đi ngắn nhất.
- Phép chia nguyên để xác định pha của một chu kỳ.

### Ý tưởng và sơ đồ

Ví dụ đồ thị có cạnh 1-2, 1-3, 1-4, 3-4, 4-5, `time = 3`, `change = 5`:

```mermaid
flowchart LR
    V1["1"] --- V2["2"]
    V1 --- V3["3"]
    V1 --- V4["4"]
    V3 --- V4
    V4 --- V5["5"]
```

Đường ngắn nhất 1 → 4 → 5 dùng 2 cạnh. Đường 1 → 3 → 4 → 5 dùng 3 cạnh (nhờ tam giác 1-3-4 có độ dài lẻ), nên `second[5] = 3`. Mô phỏng 3 cạnh:

```mermaid
flowchart LR
    T0["t = 0, xanh<br/>đi cạnh 1"] --> T1["t = 3, xanh<br/>đi cạnh 2"]
    T1 --> T2["t = 6: 6/5 = 1 lẻ, đỏ<br/>chờ tới t = 10"]
    T2 --> T3["t = 10, xanh<br/>đi cạnh 3"]
    T3 --> T4(["t = 13: đáp án"])
```

Quy tắc cập nhật trong BFS khi từ `u` (đi `d` cạnh) sang láng giềng `v`:

```mermaid
flowchart TD
    A["nxt = d + 1"] --> B{"nxt < first[v]?"}
    B -- "Có" --> C["first[v] = nxt, đưa vào hàng đợi"]
    B -- "Không" --> D{"first[v] < nxt < second[v]?"}
    D -- "Có" --> E["second[v] = nxt, đưa vào hàng đợi"]
    D -- "Không" --> F["Bỏ qua"]
```

### Các bước giải

1. Dựng danh sách kề.
2. Khởi tạo `first` và `second` bằng vô cùng, `first[1] = 0`, hàng đợi chứa `(1, 0)`.
3. Lấy `(u, d)` ra; với mỗi láng giềng `v`, áp dụng quy tắc cập nhật ở trên.
4. Mô phỏng `second[n]` cạnh: trước mỗi cạnh, nếu `(t / change)` lẻ thì `t` được đẩy tới `(t / change + 1) · change`; sau đó `t += time`.
5. Trả về `t`.

### Độ phức tạp

- **Thời gian:** O(n + e): mỗi đỉnh vào hàng đợi tối đa hai lần, mỗi lần duyệt các cạnh kề; mô phỏng tốn O(n).
- **Bộ nhớ:** O(n + e) cho đồ thị, hai mảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- Trước khi đưa "luật chờ" phức tạp vào thuật toán tìm đường, hãy hỏi: chi phí có phụ thuộc vào **đường đi cụ thể** không, hay chỉ vào **số bước**? Nếu chỉ vào số bước, tách bài thành "tìm số bước" + "quy đổi".
- BFS giữ **hai** khoảng cách mỗi đỉnh là cách gọn để tìm đường ngắn thứ hai khác độ dài; điều kiện "lớn hơn ngặt" ngăn ghi trùng giá trị.
- Đường đi được lặp đỉnh nên chu trình lẻ cho thêm 1 cạnh, quay đầu cho thêm 2 cạnh: đừng mặc định đáp án là `first + 2`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): đường đi ngắn nhất với trọng số, nền tảng Dijkstra.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kết hợp đếm số đường ngắn nhất, cũng phải lưu thêm thông tin ở mỗi đỉnh.
- [1091. Shortest Path in Binary Matrix](#p1091): BFS trên lưới, luyện kỹ năng BFS khoảng cách.
- [127. Word Ladder](#p0127): BFS trên đồ thị ẩn, nơi các cạnh có cùng chi phí.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Shortest Path)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Graph Theory, Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Graph Theory, Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Dijkstra's Algorithm, Graph Theory, Shortest Path)

---

## <a id="p2049"></a>2049. Count Nodes With the Highest Score

**Độ khó:** Trung bình · **Tag:** Array, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/count-nodes-with-the-highest-score/) · [Lời giải 4 ngôn ngữ](../../medium/2049-count-nodes-with-the-highest-score/)

### Bài toán hỏi gì

Cho một cây nhị phân với các nút `0..n-1`, biểu diễn bằng mảng cha (gốc là 0). Nếu xóa một nút cùng các cạnh của nó, cây vỡ thành vài mảnh; **điểm** của nút là tích kích thước các mảnh. Hãy đếm số nút có điểm cao nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, xóa nó rồi duyệt đồ thị để đếm kích thước từng mảnh. Mỗi nút tốn O(n), tổng O(n²): quá chậm với n = 10^5.
- **Câu hỏi mở khóa:** khi xóa nút `v`, các mảnh **là gì**? Chỉ có tối đa ba loại:
  - cây con của con trái,
  - cây con của con phải,
  - "phần còn lại" phía trên: mọi nút không thuộc cây con của `v`, có kích thước `n - size[v]` (bằng 0 nếu `v` là gốc, khi đó không tính).
- Vậy chỉ cần biết **kích thước cây con** của mọi nút. Đó là một bài "DP trên cây" kinh điển: `size[v] = 1 + tổng size các con`, tính từ lá lên gốc.
- **Tính từ dưới lên mà không đệ quy:** lấy thứ tự BFS từ gốc; duyệt ngược thứ tự đó thì mọi con đều được xử lý trước cha. Cộng `size[v]` vào `size[parent[v]]`. Cách này tránh tràn ngăn xếp khi cây suy biến thành một chuỗi dài 10^5 nút.
- **Cái bẫy tràn số:** điểm có thể tới khoảng `(n/3)^3`, cỡ 3,7·10^13, vượt `int` 32 bit. Phải dùng `long` (số của JS vẫn chính xác tới 2^53).

### Kiến thức cần có trước

- Chuyển mảng cha thành danh sách con.
- Kích thước cây con và duyệt cây theo thứ tự từ dưới lên, như [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [110. Balanced Binary Tree](13-cay-nhi-phan.md#p0110).
- Ý tưởng "phần bù" `n - size[v]`, gặp trong [1339. Maximum Product of Splitted Binary Tree](13-cay-nhi-phan.md#p1339).

### Ý tưởng và sơ đồ

Ví dụ `parents = [-1, 2, 0, 2, 0]`: gốc 0 có con 2 và 4; nút 2 có con 1 và 3.

```mermaid
flowchart TD
    N0["0 (size 5)"] --> N2["2 (size 3)"]
    N0 --> N4["4 (size 1)"]
    N2 --> N1["1 (size 1)"]
    N2 --> N3["3 (size 1)"]
```

Điểm từng nút: nút 0 được `3 · 1 = 3`; nút 2 được `1 · 1 · (5 - 3) = 2`; các lá 1, 3, 4 mỗi lá được `5 - 1 = 4`. Điểm cao nhất là 4, có 3 nút đạt.

```mermaid
flowchart LR
    V["Xóa nút v"] --> L["Mảnh trái: size[con trái]"]
    V --> R["Mảnh phải: size[con phải]"]
    V --> U["Mảnh trên: n - size[v]<br/>(bỏ qua nếu bằng 0)"]
    L --> P(["Điểm = tích các mảnh khác rỗng"])
    R --> P
    U --> P
```

### Các bước giải

1. Dựng danh sách con từ mảng cha.
2. Lấy thứ tự BFS bắt đầu từ gốc 0.
3. Đặt `size[v] = 1` cho mọi nút; duyệt ngược thứ tự BFS, cộng `size[v]` vào `size[parent[v]]`.
4. Với mỗi nút: nhân kích thước các cây con của nó, nhân thêm `n - size[v]` nếu dương.
5. Theo dõi điểm lớn nhất và số nút đạt điểm đó.

### Độ phức tạp

- **Thời gian:** O(n): một lần BFS, một lần cộng dồn kích thước, một lần tính điểm.
- **Bộ nhớ:** O(n) cho danh sách con, thứ tự BFS và mảng kích thước.

### Sau bài này bạn nên biết

- Khi xóa một nút hoặc cắt một cạnh của cây, các mảnh luôn là "các cây con bên dưới" và "phần bù phía trên"; kích thước cây con trả lời được cả hai.
- Thứ tự BFS đảo ngược là cách đơn giản để làm DP từ lá lên gốc mà không cần đệ quy.
- Tích của nhiều kích thước dễ tràn `int`: luôn ước lượng giá trị lớn nhất trước khi chọn kiểu.

### Bài nâng cao gợi ý

- [1339. Maximum Product of Splitted Binary Tree](13-cay-nhi-phan.md#p1339): cắt một cạnh để tích tổng hai phần lớn nhất, cùng mẹo "phần bù".
- [834. Sum of Distances in Tree](#p0834): DP trên cây hai lượt (lên rồi xuống) dùng kích thước cây con.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): DP trên cây cho dạng mảng cha, kết hợp thông tin từ các con.
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124): kết hợp kết quả từ hai cây con tại mỗi nút, nền tảng của DP trên cây nhị phân.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](13-cay-nhi-phan.md#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [687. Longest Univalue Path](13-cay-nhi-phan.md#p0687) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p2050"></a>2050. Parallel Courses III

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/parallel-courses-iii/) · [Lời giải 4 ngôn ngữ](../../hard/2050-parallel-courses-iii/)

### Bài toán hỏi gì

Có `n` khóa học, mỗi khóa cần một số tháng nhất định để hoàn thành, và một số quan hệ "khóa này phải xong trước khi khóa kia bắt đầu" (không có chu trình). Được học song song bao nhiêu khóa cũng được. Hãy tìm số tháng ít nhất để hoàn thành tất cả.

### Cách nghĩ

- **Song song không giới hạn đổi hẳn bản chất bài toán:** không cần lên lịch hay chọn khóa nào học trước; mỗi khóa cứ bắt đầu **ngay khi** khóa tiên quyết cuối cùng của nó xong. Trì hoãn chẳng bao giờ có lợi.
- Vậy thời điểm xong sớm nhất của một khóa là: `finish[v] = time[v] + max(finish[u])` với `u` chạy qua các khóa tiên quyết của `v` (bằng `time[v]` nếu không có khóa tiên quyết). Đáp án là `max(finish[v])`.
- Đây là bài **đường đi dài nhất trên DAG**, còn gọi là "đường găng" (critical path) trong quản lý dự án: chuỗi phụ thuộc dài nhất quyết định tổng thời gian.
- **Tính theo thứ tự nào?** Công thức của `v` cần mọi khóa tiên quyết đã có kết quả cuối cùng. Thứ tự tô-pô đảm bảo đúng điều đó. Thuật toán Kahn (hàng đợi các đỉnh có bậc vào 0) vừa cho thứ tự vừa cho chỗ để "đẩy" kết quả: khi lấy `v` ra, cập nhật `start[w] = max(start[w], finish[v])` cho mọi khóa `w` phụ thuộc `v`.
- Đường dài nhất trên đồ thị tổng quát là bài khó (NP-khó), nhưng trên DAG thì chỉ là một lượt DP: hãy nhớ điều này.

### Kiến thức cần có trước

- Sắp xếp tô-pô bằng thuật toán Kahn, xem [210. Course Schedule II](#p0210).
- Phát hiện chu trình và bậc vào, xem [207. Course Schedule](#p0207).
- Quy hoạch động trên DAG.

### Ý tưởng và sơ đồ

Ví dụ 5 khóa với thời gian `[1, 2, 3, 4, 5]` và quan hệ 1→5, 2→5, 3→5, 3→4, 4→5:

```mermaid
flowchart LR
    C1["Khóa 1<br/>1 tháng, xong lúc 1"] --> C5["Khóa 5<br/>bắt đầu 7, xong lúc 12"]
    C2["Khóa 2<br/>2 tháng, xong lúc 2"] --> C5
    C3["Khóa 3<br/>3 tháng, xong lúc 3"] --> C5
    C3 --> C4["Khóa 4<br/>bắt đầu 3, xong lúc 7"]
    C4 --> C5
```

Đường găng là 3 → 4 → 5 với tổng `3 + 4 + 5 = 12` tháng; các khóa 1 và 2 có "thời gian dư" vì xong rất sớm.

```mermaid
flowchart TD
    I["Đưa mọi khóa có bậc vào 0 vào hàng đợi"] --> Q{"Hàng đợi rỗng?"}
    Q -- "Có" --> R(["Trả về max finish"])
    Q -- "Không" --> P["Lấy v: finish = start[v] + time[v]<br/>cập nhật đáp án"]
    P --> U["Với mỗi w sau v:<br/>start[w] = max(start[w], finish)<br/>giảm bậc vào của w"]
    U --> Z{"Bậc vào của w = 0?"}
    Z -- "Có" --> PUSH["Đưa w vào hàng đợi"] --> Q
    Z -- "Không" --> Q
```

### Các bước giải

1. Dựng danh sách kề và mảng bậc vào (chuyển số khóa về chỉ số 0).
2. Đưa mọi khóa có bậc vào 0 vào hàng đợi; `start[v] = 0` cho mọi khóa.
3. Lấy `v` ra, tính `finish = start[v] + time[v]`, cập nhật đáp án.
4. Với mỗi khóa `w` phụ thuộc `v`: `start[w] = max(start[w], finish)`, giảm bậc vào; nếu về 0 thì đưa vào hàng đợi.
5. Khi hàng đợi rỗng, trả về finish lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n + r) với r là số quan hệ: mỗi khóa vào hàng đợi một lần, mỗi cạnh được xét một lần.
- **Bộ nhớ:** O(n + r) cho đồ thị, bậc vào và mảng `start`.

### Sau bài này bạn nên biết

- "Làm song song không giới hạn + ràng buộc thứ tự" = **đường đi dài nhất trên DAG** (đường găng).
- Thứ tự tô-pô là "trục thời gian" tự nhiên cho DP trên DAG: khi xử lý một đỉnh, mọi đỉnh nó phụ thuộc đã xong.
- Đáp án là max trên **mọi** khóa, không chỉ các khóa cuối cùng: một khóa không có khóa nào phụ thuộc vẫn có thể là khóa xong muộn nhất.
- Nếu số khóa học song song bị giới hạn (như bài Parallel Courses II), bài toán trở nên khó hơn hẳn và cần DP trên tập con.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210): nền tảng của thuật toán Kahn và kiểm tra chu trình.
- [1494. Parallel Courses II](10-quy-hoach-dong.md#p1494): giới hạn số khóa mỗi kỳ, phải chuyển sang DP trên mặt nạ bit.
- [329. Longest Increasing Path in a Matrix](#p0329): đường đi dài nhất trên một DAG ẩn trong lưới, giải bằng ghi nhớ hoặc tô-pô.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Directed Acyclic Graph, Dynamic Programming, Graph Theory, Topological Sort)
- [851. Loud and Rich](#p0851) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1728. Cat and Mouse II](#p1728) (Array, Dynamic Programming, Graph Theory, Topological Sort)
- [1857. Largest Color Value in a Directed Graph](#p1857) (Directed Acyclic Graph, Dynamic Programming, Graph Theory, Topological Sort)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Dynamic Programming, Graph Theory, Topological Sort)

---

## <a id="p2059"></a>2059. Minimum Operations to Convert Number

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-convert-number/) · [Lời giải 4 ngôn ngữ](../../medium/2059-minimum-operations-to-convert-number/)

### Bài toán hỏi gì

Bắt đầu với `x = start`. Mỗi thao tác chọn một số trong mảng `nums` rồi cộng, trừ hoặc XOR số đó vào `x`. Chỉ được thao tác khi `x` còn nằm trong `[0, 1000]`, nhưng kết quả được phép vượt ra ngoài. Tìm số thao tác ít nhất để `x` bằng `goal`, hoặc -1 nếu không thể.

### Cách nghĩ

- **Nhận dạng:** "số thao tác ít nhất", mỗi thao tác có chi phí 1, trạng thái là một con số. Đây là **đường đi ngắn nhất trên đồ thị không trọng số**, tức là BFS.
- **Đồ thị có bao lớn?** Thoạt nhìn `x` có thể đi tới vô hạn giá trị. Nhưng đề cho biết khi `x` ra khỏi `[0, 1000]` thì **không được thao tác tiếp**. Vậy chỉ có 1001 đỉnh có cạnh đi ra; mọi giá trị ngoài khoảng là "ngõ cụt". Đồ thị rất nhỏ.
- **Bẫy quan trọng:** `goal` có thể nằm **ngoài** `[0, 1000]` (ví dụ âm). Vì vậy phải so sánh giá trị vừa tạo ra với `goal` **trước** khi kiểm tra nó có nằm trong khoảng để đưa vào hàng đợi hay không.
- Đánh dấu đã thăm khi **đưa vào hàng đợi** (không phải khi lấy ra) để mỗi đỉnh vào hàng đợi đúng một lần.

### Kiến thức cần có trước

- BFS theo từng tầng trên đồ thị ẩn (đỉnh được sinh ra khi cần), như ở [127. Word Ladder](#p0127).
- Phép XOR trên số nguyên.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 4, 12]`, `start = 2`, `goal = 12`:

```mermaid
flowchart LR
    S["Tầng 0: 2"] --> L1["Tầng 1: 4, 0, 6, 14<br/>(-2, -10 ra ngoài khoảng)<br/>chưa có 12"]
    L1 --> F["Tầng 2: từ 14, 14 - 2 = 12"]
    F --> R(["Đáp án 2"])
```

Xử lý mỗi giá trị `y` sinh ra từ `x`:

```mermaid
flowchart TD
    X["Lấy x từ hàng đợi"] --> G["Với mỗi num: y thuộc<br/>x + num, x - num, x XOR num"]
    G --> Q1{"y == goal?"}
    Q1 -- "Có" --> OK(["Trả về số bước"])
    Q1 -- "Không" --> Q2{"0 ≤ y ≤ 1000<br/>và chưa thăm?"}
    Q2 -- "Có" --> PUSH["Đánh dấu, đưa y vào hàng đợi"]
    Q2 -- "Không" --> SKIP["Bỏ qua: ngõ cụt hoặc đã thăm"]
```

Thứ tự hai câu hỏi trong sơ đồ chính là điểm mấu chốt của bài: nếu đảo lại, ta sẽ bỏ lỡ các đích ngoài khoảng như `goal = -4`.

### Các bước giải

1. Tạo mảng `seen` cỡ 1001, đánh dấu `start`, đưa `start` vào hàng đợi, `steps = 0`.
2. Lặp khi hàng đợi chưa rỗng: tăng `steps`, xử lý hết các phần tử của tầng hiện tại.
3. Với mỗi `x` và mỗi `num`, tạo ba giá trị `x + num`, `x - num`, `x ^ num`.
4. Nếu giá trị bằng `goal`, trả về `steps`.
5. Nếu giá trị trong `[0, 1000]` và chưa thăm, đánh dấu và đưa vào hàng đợi.
6. Hàng đợi rỗng mà chưa gặp `goal`: trả về -1.

### Độ phức tạp

- **Thời gian:** O(1001 · m) với m là độ dài `nums`: mỗi đỉnh được mở rộng một lần với 3m cạnh.
- **Bộ nhớ:** O(1001) cho mảng đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- **"Ít bước nhất" với chi phí đều nhau → BFS.** Hãy tìm xem trạng thái là gì và có bao nhiêu trạng thái.
- **Giới hạn của đề thường chính là giới hạn của không gian trạng thái.** Ở đây ràng buộc `[0, 1000]` biến một bài tưởng vô hạn thành 1001 đỉnh.
- Phân biệt **đỉnh có thể là đích** và **đỉnh có thể mở rộng tiếp**: kiểm tra đích trước, lọc phạm vi sau.
- Trong JS/TS, `x ^ num` làm việc trên số nguyên 32 bit; ở đây giá trị nhỏ nên an toàn.

### Bài nâng cao gợi ý

- [752. Open the Lock](#p0752): BFS trên không gian trạng thái hữu hạn với các trạng thái bị cấm.
- [127. Word Ladder](#p0127): Word Ladder, BFS trên đồ thị ẩn sinh cạnh khi cần.
- [1654. Minimum Jumps to Reach Home](#p1654): BFS có thêm trạng thái phụ và cần tự xác định biên tìm kiếm.
- [991. Broken Calculator](05-toan-va-bit.md#p0991): cũng là biến đổi số với số bước ít nhất, nhưng có lời giải tham lam đi ngược.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search)
- [322. Coin Change](10-quy-hoach-dong.md#p0322) (Array, Breadth-First Search)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search)

---

## <a id="p2076"></a>2076. Process Restricted Friend Requests

**Độ khó:** Khó · **Tag:** Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/process-restricted-friend-requests/) · [Lời giải 4 ngôn ngữ](../../hard/2076-process-restricted-friend-requests/)

### Bài toán hỏi gì

Có `n` người. Tình bạn có tính bắc cầu: bạn của bạn cũng nằm chung một nhóm. Một số cặp người **không bao giờ** được nằm chung nhóm, dù trực tiếp hay gián tiếp. Các lời mời kết bạn đến lần lượt; với mỗi lời mời, chấp nhận (và gộp hai nhóm) chỉ khi việc gộp không vi phạm cặp cấm nào. Trả về kết quả chấp nhận hay từ chối cho từng lời mời.

### Cách nghĩ

- **Nhận dạng cấu trúc:** "nhóm bắc cầu" và "gộp hai nhóm" là dấu hiệu rõ nhất của **Union-Find** (DSU). Mỗi nhóm được đại diện bởi một gốc.
- **Ngây thơ:** mỗi lần chấp nhận thử, dựng lại toàn bộ đồ thị rồi BFS kiểm tra mọi cặp cấm. Tốn O(q · (n + q + r)), lại phức tạp vì phải "hoàn tác" khi bị từ chối.
- **Câu hỏi mở khóa:** gộp nhóm `A` và nhóm `B` thì **cái gì mới** có thể sai? Mọi cặp cấm trước đó đã ở hai nhóm khác nhau (vì trạng thái hiện tại hợp lệ). Sau khi gộp, chỉ những cặp có **một người trong A và một người trong B** mới bị dính vào nhau. Vậy ta chỉ cần kiểm tra: có cặp cấm `(x, y)` nào mà `{find(x), find(y)} = {gốc A, gốc B}` không?
- **Không cần hoàn tác:** ta kiểm tra **trước** khi gộp, nên lời mời bị từ chối không làm thay đổi gì.
- **Trường hợp đặc biệt:** nếu hai người đã cùng nhóm, lời mời luôn được chấp nhận (không có gì thay đổi).
- Giới hạn `n, q, r ≤ 1000` khiến cách duyệt toàn bộ danh sách cấm cho mỗi lời mời (khoảng một triệu phép `find`) hoàn toàn đủ nhanh.

### Kiến thức cần có trước

- Union-Find với nén đường đi: `find`, `union` gần như O(1).
- Thành phần liên thông trong đồ thị vô hướng (xem [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) hoặc bài [547. Number of Provinces](#p0547)).
- Tư duy bất biến: "trạng thái hiện tại luôn hợp lệ" giúp chỉ cần kiểm tra phần thay đổi.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, cặp cấm `(0,1), (1,2), (2,3)`, các lời mời `(0,4), (1,2), (3,1), (3,4)`:

```mermaid
flowchart TD
    R1["(0,4): nhóm {0} và {4}<br/>không cặp cấm nào nối hai nhóm"] -- "chấp nhận" --> S1["Nhóm: {0,4} {1} {2} {3}"]
    S1 --> R2["(1,2): cặp cấm (1,2) nối {1} với {2}"]
    R2 -- "từ chối" --> S2["Nhóm giữ nguyên"]
    S2 --> R3["(3,1): xét (0,1): {0,4}-{1} không phải {3}-{1}<br/>(1,2), (2,3) cũng không khớp"]
    R3 -- "chấp nhận" --> S3["Nhóm: {0,4} {1,3} {2}"]
    S3 --> R4["(3,4): gộp {1,3} với {0,4}<br/>cặp cấm (0,1) nối hai nhóm này"]
    R4 -- "từ chối" --> OUT(["[true, false, true, false]"])
```

Quyết định cho mỗi lời mời:

```mermaid
flowchart TD
    A["Lời mời (u, v)"] --> B["ru = find(u), rv = find(v)"]
    B --> C{"ru == rv?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> D{"Có cặp cấm (x, y) với<br/>{find(x), find(y)} = {ru, rv}?"}
    D -- "Có" --> F(["false, không gộp"])
    D -- "Không" --> G["parent[ru] = rv"] --> T2(["true"])
```

### Các bước giải

1. Khởi tạo `parent[i] = i` cho mọi người.
2. Với lời mời `(u, v)`: tính `ru = find(u)`, `rv = find(v)`. Nếu bằng nhau, ghi `true`.
3. Ngược lại, duyệt mọi cặp cấm `(x, y)`, tính `rx`, `ry`. Nếu `(rx, ry)` là `(ru, rv)` hoặc `(rv, ru)`, ghi `false` và bỏ qua.
4. Nếu không cặp cấm nào chặn, gộp `ru` vào `rv` và ghi `true`.

### Độ phức tạp

- **Thời gian:** O(q · r · α(n)), với `q` lời mời và `r` cặp cấm; mỗi lời mời duyệt toàn bộ danh sách cấm.
- **Bộ nhớ:** O(n) cho mảng `parent`.

### Sau bài này bạn nên biết

- **Kiểm tra trước, gộp sau:** khi một thao tác có thể bị từ chối, hãy kiểm tra điều kiện trên trạng thái hiện tại để khỏi phải hoàn tác.
- **Chỉ kiểm tra phần thay đổi:** nếu trạng thái luôn hợp lệ, một thao tác gộp chỉ có thể phá vỡ những ràng buộc nối đúng hai thành phần được gộp.
- So sánh **gốc**, không so sánh người: cặp cấm `(x, y)` bị vi phạm khi gốc của chúng trùng với hai gốc đang gộp, dù `x`, `y` không phải `u`, `v`.
- Nhớ cả hai chiều `(ru, rv)` và `(rv, ru)`.

### Bài nâng cao gợi ý

- [990. Satisfiability of Equality Equations](#p0990): Union-Find với ràng buộc "bằng" và "khác", kiểm tra mâu thuẫn.
- [721. Accounts Merge](#p0721): gộp nhóm theo khóa chung bằng Union-Find.
- [2092. Find All People With Secret](#p2092): Union-Find theo thời gian, có thao tác tách lại những người không được nối.
- [1697. Checking Existence of Edge Length Limited Paths](#p1697): xử lý truy vấn ngoại tuyến kết hợp Union-Find.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Graph Theory, Union-Find)

---

## <a id="p2092"></a>2092. Find All People With Secret

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-people-with-secret/) · [Lời giải 4 ngôn ngữ](../../hard/2092-find-all-people-with-secret/)

### Bài toán hỏi gì

Người số 0 biết một bí mật và kể cho `firstPerson` ở thời điểm 0. Sau đó có nhiều cuộc gặp, mỗi cuộc gặp giữa hai người vào một thời điểm; ai biết bí mật sẽ kể cho người kia ngay lập tức, và bí mật có thể lan qua nhiều cuộc gặp diễn ra **cùng một thời điểm**. Trả về tất cả những người biết bí mật ở cuối cùng (thứ tự tuỳ ý).

### Cách nghĩ

- **Ngây thơ:** coi mọi cuộc gặp là cạnh của một đồ thị rồi tìm thành phần liên thông chứa người 0. Sai, vì **thời gian có chiều**: nếu A gặp B lúc 5 rồi B mới biết bí mật lúc 8, thì A không biết được.
- **Bước đầu đúng:** sắp xếp các cuộc gặp theo thời gian và xử lý theo thứ tự. Nhưng các cuộc gặp **cùng thời điểm** phải xử lý như một khối, vì bí mật lan tức thì trong khối đó, theo bất kỳ thứ tự nào.
- Trong một khối cùng thời điểm, bí mật lan theo **thành phần liên thông** của các cuộc gặp trong khối. Ta có thể BFS/DFS trên đồ thị nhỏ của khối, hoặc dùng **union-find**.
- **Câu hỏi then chốt với union-find:** sau khối này, những người được nối với nhau nhưng *không* chạm tới người 0 thì sao? Liên kết của họ chỉ có ý nghĩa ở thời điểm đó. Nếu giữ lại, sau này một người trong nhóm biết bí mật thì cả nhóm sẽ "biết" theo, mà điều đó sai. Vì vậy phải **hoàn tác**: đặt lại `parent[x] = x` cho mọi người tham gia khối mà không cùng tập với người 0.
- Việc đặt lại an toàn nhờ một **bất biến**: giữa các khối, mỗi tập hoặc là tập của người 0, hoặc chỉ có một người. Do đó các tập "không biết bí mật" sinh ra trong khối chỉ gồm người tham gia khối, và đặt lại họ là xoá sạch các tập đó.
- Mẹo nhỏ: khi hợp nhất, luôn để gốc của người 0 làm gốc, khi đó "biết bí mật" đơn giản là `find(x) == find(0)`.

### Kiến thức cần có trước

- Union-find (disjoint set) với nén đường đi; xem [547. Number of Provinces](#p0547).
- Sắp xếp theo khoá và gom nhóm các phần tử có khoá bằng nhau.
- Thành phần liên thông trong đồ thị vô hướng.

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, cuộc gặp `[1,2,5]`, `[2,3,8]`, `[1,5,10]`, `firstPerson = 1`:

```mermaid
flowchart LR
    T0["t = 0: {0, 1} biết"] --> T5["t = 5: 1 gặp 2<br/>{0, 1, 2}"]
    T5 --> T8["t = 8: 2 gặp 3<br/>{0, 1, 2, 3}"]
    T8 --> T10["t = 10: 1 gặp 5<br/>{0, 1, 2, 3, 5}"]
    T10 --> R(["Đáp án: 0, 1, 2, 3, 5"])
```

Vì sao phải hoàn tác: cuộc gặp 2–3 lúc 5 xảy ra **trước** khi 2 biết bí mật (lúc 7).

```mermaid
flowchart TD
    A["t = 5: 2 gặp 3<br/>union(2, 3)"] --> Q{"2 hoặc 3 cùng tập với 0?"}
    Q -- "Không" --> RS["đặt lại parent[2] = 2, parent[3] = 3"]
    Q -- "Có" --> KEEP["giữ liên kết"]
    RS --> B["t = 7: 1 (đã biết) gặp 2<br/>2 biết bí mật"]
    B --> C(["3 KHÔNG biết, đúng"])
```

Nếu quên bước đặt lại, ở `t = 7` cả 3 cũng bị coi là biết bí mật.

### Các bước giải

1. Khởi tạo union-find cho `n` người; hợp nhất `0` và `firstPerson`.
2. Sắp xếp các cuộc gặp theo thời gian.
3. Với mỗi khối cùng thời điểm: hợp nhất từng cặp; sau đó với mỗi người tham gia khối, nếu `find(x) != find(0)` thì đặt `parent[x] = x`.
4. Trả về mọi người `p` có `find(p) == find(0)`.

### Độ phức tạp

- **Thời gian:** O(m log m + (m + n) · α(n)), phần lớn là sắp xếp `m` cuộc gặp.
- **Bộ nhớ:** O(n) cho mảng `parent` (cộng bản sao đã sắp xếp của các cuộc gặp).

### Sau bài này bạn nên biết

- Bài đồ thị **có yếu tố thời gian**: sắp xếp theo thời gian và xử lý theo khối thời điểm.
- Union-find không hỗ trợ "tách", nhưng có thể **hoàn tác có kiểm soát** khi biết chắc tập cần xoá chỉ gồm những nút vừa chạm tới.
- Giữ một nút đặc biệt (người 0) luôn là gốc giúp câu hỏi "thuộc nhóm đặc biệt không" chỉ còn một phép `find`.
- Cách thay thế: với mỗi khối, dựng đồ thị nhỏ và BFS từ những người đã biết bí mật; cũng O(m log m).

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): union-find cơ bản, đếm thành phần liên thông.
- [721. Accounts Merge](#p0721): union-find trên các khoá chung, gom nhóm kết quả.
- [1697. Checking Existence of Edge Length Limited Paths](#p1697): sắp xếp cạnh và truy vấn rồi union-find dần, cùng tinh thần "xử lý theo thứ tự".

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [721. Accounts Merge](#p0721) (Breadth-First Search, Depth-First Search, Sorting, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p2097"></a>2097. Valid Arrangement of Pairs

**Độ khó:** Khó · **Tag:** Array, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-arrangement-of-pairs/) · [Lời giải 4 ngôn ngữ](../../hard/2097-valid-arrangement-of-pairs/)

### Bài toán hỏi gì

Cho một danh sách các cặp `[đầu, cuối]`. Hãy xếp **tất cả** các cặp thành một hàng sao cho phần cuối của mỗi cặp bằng phần đầu của cặp kế tiếp. Đề đảm bảo luôn có cách xếp; trả về một cách bất kỳ.

### Cách nghĩ

- **Ngây thơ:** quay lui, thử lần lượt cặp nào đi tiếp. Với tới 10^5 cặp, số nhánh bùng nổ và rất dễ đi vào ngõ cụt.
- **Đổi góc nhìn:** coi mỗi giá trị là một **đỉnh**, mỗi cặp `[a, b]` là một **cạnh có hướng** `a → b`. Một cách xếp hợp lệ chính là một đường đi dùng **mỗi cạnh đúng một lần**: **đường đi Euler**. Bài toán ghép cặp biến thành bài toán đồ thị cổ điển.
- **Câu hỏi 1, bắt đầu từ đâu?** Trên đường đi Euler, mỗi lần đi qua một đỉnh là một lần vào và một lần ra. Chỉ đỉnh đầu có thừa một lần ra và đỉnh cuối thừa một lần vào. Vậy xuất phát ở đỉnh có `bậc ra - bậc vào = 1`; nếu không có đỉnh nào như vậy, đường đi là một chu trình và đỉnh nào có cạnh cũng được.
- **Câu hỏi 2, đi thế nào để không kẹt?** Đi tham lam có thể quay về ngõ cụt khi còn cạnh chưa dùng. **Thuật toán Hierholzer** giải quyết gọn: cứ đi theo cạnh chưa dùng, đẩy đỉnh vào ngăn xếp; khi đỉnh nằm trên cùng ngăn xếp hết cạnh, lấy nó ra ghi vào kết quả. Các vòng phụ bị bỏ sót sẽ tự được "khâu" vào khi ngăn xếp lùi lại. Đảo ngược kết quả là được đường đi.

### Kiến thức cần có trước

- Biểu diễn đồ thị có hướng bằng danh sách kề (bảng băm từ đỉnh tới danh sách đỉnh kề).
- Bậc vào, bậc ra của đỉnh.
- Duyệt DFS bằng ngăn xếp tường minh.
- Ý tưởng tương tự trong [332. Reconstruct Itinerary](#p0332).

### Ý tưởng và sơ đồ

Ví dụ `pairs = [[5,1], [4,5], [11,9], [9,4]]` thành đồ thị:

```mermaid
flowchart LR
    N11["11"] --> N9["9"]
    N9 --> N4["4"]
    N4 --> N5["5"]
    N5 --> N1["1"]
```

Đỉnh `11` có bậc ra hơn bậc vào 1 nên là điểm xuất phát. Kết quả: `[[11,9], [9,4], [4,5], [5,1]]`.

Khi có vòng phụ, Hierholzer khâu nó vào. Ví dụ `pairs = [[1,2], [1,3], [2,1]]`, xuất phát ở `1` (ra 2, vào 1). Giả sử lấy cạnh `1 → 3` trước:

```mermaid
flowchart TD
    S["Ngăn xếp [1]"] --> A["Đi 1 → 3<br/>ngăn xếp [1, 3]"]
    A --> B["3 hết cạnh: ghi 3<br/>ngăn xếp [1]"]
    B --> C["Đi 1 → 2 → 1<br/>ngăn xếp [1, 2, 1]"]
    C --> D["Lần lượt hết cạnh: ghi 1, 2, 1"]
    D --> E["Kết quả ghi: 3, 1, 2, 1<br/>đảo ngược: 1, 2, 1, 3"]
    E --> R(["[[1,2], [2,1], [1,3]]"])
```

Ngõ cụt `3` được ghi **đầu tiên**, nên sau khi đảo nó nằm **cuối cùng**: vòng `1 → 2 → 1` tự chen vào trước nó.

### Các bước giải

1. Dựng danh sách kề và tính `bậc ra - bậc vào` cho mọi đỉnh.
2. Chọn đỉnh xuất phát: đỉnh có hiệu bằng 1, nếu không có thì lấy phần đầu của cặp đầu tiên.
3. Đẩy đỉnh xuất phát vào ngăn xếp. Lặp khi ngăn xếp chưa rỗng: nếu đỉnh trên cùng còn cạnh chưa dùng thì gỡ một cạnh và đẩy đỉnh đích vào; ngược lại lấy đỉnh ra và ghi vào `path`.
4. Đảo `path`, rồi ghép từng hai đỉnh liên tiếp thành một cặp.

### Độ phức tạp

- **Thời gian:** O(E): mỗi cạnh được gỡ và mỗi đỉnh trên đường được đẩy, lấy ra một lần.
- **Bộ nhớ:** O(E) cho danh sách kề, ngăn xếp và đường đi.

### Sau bài này bạn nên biết

- **Nhận diện Euler:** "dùng mỗi cặp/cạnh/mảnh đúng một lần, nối đuôi nhau" là dấu hiệu của đường đi Euler, không phải Hamilton (mỗi **đỉnh** một lần, bài toán khó hơn rất nhiều).
- **Điều kiện tồn tại:** đồ thị có hướng có đường đi Euler khi mọi đỉnh cân bằng, trừ tối đa một đỉnh thừa ra 1 và một đỉnh thừa vào 1 (và các cạnh liên thông).
- **Hierholzer ghi đỉnh khi rút lui**, không phải khi đi tới; quên đảo ngược ở cuối là lỗi hay gặp.
- Viết bằng ngăn xếp tường minh thay vì đệ quy để tránh tràn ngăn xếp khi có 10^5 cạnh.
- Giá trị đỉnh lên tới 10^9 nên dùng bảng băm, không dùng mảng chỉ số.
- Cặp trùng nhau và vòng tự thân (`[a, a]`) là cạnh bình thường, thuật toán xử lý tự nhiên.

### Bài nâng cao gợi ý

- [332. Reconstruct Itinerary](#p0332): đường đi Euler nhưng phải chọn thứ tự từ điển nhỏ nhất.
- [753. Cracking the Safe](#p0753): dựng chuỗi de Bruijn bằng chu trình Euler trên đồ thị các tiền tố.
- [1743. Restore the Array From Adjacent Pairs](01-mang-va-bang-bam.md#p1743): nối các cặp thành một dãy, phiên bản vô hướng và đơn giản hơn.

### Bài liên quan (cùng tag)

- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory, Semi-Eulerian Graph)
- [753. Cracking the Safe](#p0753) (Depth-First Search, Eulerian Circuit, Eulerian Path, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Depth-First Search, Graph Theory)
- [851. Loud and Rich](#p0851) (Array, Depth-First Search, Graph Theory)
- [924. Minimize Malware Spread](#p0924) (Array, Depth-First Search, Graph Theory)

---

## <a id="p2101"></a>2101. Detonate the Maximum Bombs

**Độ khó:** Trung bình · **Tag:** Array, Math, Depth-First Search, Breadth-First Search, Graph Theory, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/detonate-the-maximum-bombs/) · [Lời giải 4 ngôn ngữ](../../medium/2101-detonate-the-maximum-bombs/)

### Bài toán hỏi gì

Mỗi quả bom có toạ độ tâm và bán kính nổ. Khi một quả nổ, mọi quả bom có tâm nằm trong (hoặc trên) vòng tròn nổ của nó cũng nổ theo, và dây chuyền cứ thế tiếp tục. Được kích nổ đúng một quả, hỏi tối đa bao nhiêu quả bom sẽ nổ.

### Cách nghĩ

- **Ngây thơ:** mô phỏng trực tiếp: kích quả `s`, lặp lại "tìm quả nào trong vòng nổ của các quả đã nổ" cho tới khi không còn quả mới. Làm vậy cho mọi `s` vẫn ổn với n nhỏ, nhưng nếu mỗi lần lại tính khoảng cách từ đầu thì lãng phí và dễ viết rối.
- **Đặt câu hỏi đúng:** "quả `i` nổ có kéo theo quả `j` không?" chỉ phụ thuộc vào cặp `(i, j)`, không phụ thuộc vào thứ tự nổ. Đó là một **cạnh của đồ thị**. Tính sẵn mọi cạnh một lần, phần còn lại là bài toán **tìm các đỉnh đến được** từ một đỉnh.
- **Bẫy lớn nhất:** quan hệ này **có hướng**. Bom to với tới bom nhỏ, nhưng bom nhỏ chưa chắc với ngược lại. Nếu coi đồ thị là vô hướng rồi dùng Union-Find để gộp thành phần, đáp án sẽ sai. Vì vậy phải chạy DFS/BFS riêng từ từng quả.
- **Tránh số thực:** so sánh `dx² + dy² ≤ r²` thay vì lấy căn. Với toạ độ và bán kính tới 10^5, các bình phương vượt 2^31, nên C# phải dùng `long`.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- DFS/BFS để đếm số đỉnh đến được, như trong [200. Number of Islands](#p0200) hay [841. Keys and Rooms](#p0841).
- Khoảng cách Euclid và mẹo so sánh bình phương để tránh `sqrt`.
- Phân biệt đồ thị có hướng và vô hướng.

### Ý tưởng và sơ đồ

Ví dụ ba quả: A ở `(0,0)` bán kính 5, B ở `(3,4)` bán kính 1, C ở `(10,0)` bán kính 2. Khoảng cách A–B đúng bằng 5 nên A kéo theo B; B quá nhỏ để chạm A; C quá xa cả hai.

```mermaid
flowchart LR
    A["A (0,0) r=5"] -- "d = 5 ≤ 5" --> B["B (3,4) r=1"]
    B -. "d = 5 > 1: không nổ ngược" .-> A
    C["C (10,0) r=2"]
```

Kích A thì nổ 2 quả, kích B hay C thì chỉ 1 quả. Nếu gộp A và B vào "một nhóm" theo kiểu vô hướng, ta sẽ tưởng kích B cũng được 2 quả, sai.

Quy trình tổng thể:

```mermaid
flowchart TD
    G["Dựng cạnh i → j khi<br/>(xi-xj)² + (yi-yj)² ≤ ri²"] --> L["Với mỗi quả s"]
    L --> D["DFS từ s, đánh dấu seen"]
    D --> C["count = số đỉnh đã thăm"]
    C --> M["best = max(best, count)"]
    M --> Q{"Còn quả s nào?"}
    Q -- "Còn" --> L
    Q -- "Hết" --> R(["Trả về best"])
```

### Các bước giải

1. Với mọi cặp có thứ tự `(i, j)`, `i ≠ j`, thêm cạnh `i → j` nếu bình phương khoảng cách không vượt quá `ri²`.
2. Với mỗi đỉnh xuất phát `s`, tạo mảng `seen` mới, chạy DFS bằng ngăn xếp và đếm số đỉnh thăm được.
3. Trả về số đếm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n³) trong trường hợp xấu nhất: dựng đồ thị O(n²), mỗi lần DFS duyệt tới O(n²) cạnh, làm n lần. Với n ≤ 100 thì rất nhẹ.
- **Bộ nhớ:** O(n²) cho danh sách kề.

### Sau bài này bạn nên biết

- Khi một hiệu ứng "lan truyền" theo quan hệ cặp đôi cố định, hãy **dựng đồ thị trước**, rồi bài toán thành tìm tập đỉnh đến được.
- Kiểm tra kỹ quan hệ có **đối xứng** không. Không đối xứng thì không dùng Union-Find, mà phải duyệt riêng từ từng đỉnh.
- So sánh khoảng cách bằng **bình phương** để giữ số nguyên, và nhớ nguy cơ tràn số.
- Đề hỏi "kích đúng một quả" nên đáp án nhỏ nhất là 1, kể cả khi không quả nào chạm nhau.

### Bài nâng cao gợi ý

- [841. Keys and Rooms](#p0841): cùng câu hỏi "đến được bao nhiêu phòng" trên đồ thị có hướng.
- [547. Number of Provinces](#p0547): phiên bản vô hướng, ở đó Union-Find mới đúng; so sánh để thấy vì sao bài bom thì không.
- [1971. Find if Path Exists in Graph](#p1971): bài tập cơ bản về tính liên thông bằng DFS/BFS.

### Bài liên quan (cùng tag)

- [3235. Check if the Rectangle Corner Is Reachable](05-toan-va-bit.md#p3235) (Array, Breadth-First Search, Depth-First Search, Geometry, Math)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Graph Theory, Math)

---

## <a id="p2115"></a>2115. Find All Possible Recipes from Given Supplies

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) · [Lời giải 4 ngôn ngữ](../../medium/2115-find-all-possible-recipes-from-given-supplies/)

### Bài toán hỏi gì

Mỗi công thức nấu ăn cần một danh sách nguyên liệu, và một nguyên liệu có thể lại chính là một công thức khác. Ta có sẵn vô hạn một số nguyên liệu cơ bản. Hãy liệt kê mọi công thức có thể nấu được, theo thứ tự bất kỳ.

### Cách nghĩ

- **Ngây thơ:** với từng công thức, đệ quy kiểm tra xem mọi nguyên liệu của nó có làm được không. Phải nhớ kết quả để khỏi tính lại, và phải cẩn thận với vòng lặp (A cần B, B cần A) kẻo đệ quy chạy mãi. Làm được, nhưng dễ sai.
- **Đổi góc nhìn:** thay vì hỏi "công thức này cần gì?", hãy hỏi ngược lại: *"khi vừa có thêm một thứ, những công thức nào được lợi?"*. Vẽ cạnh có hướng **nguyên liệu → công thức dùng nó**. Một công thức nấu được đúng khi mọi cạnh đi vào nó đều xuất phát từ thứ ta đã có.
- Đó chính là **sắp xếp tô-pô theo Kahn**: mỗi công thức giữ một bộ đếm "còn thiếu bao nhiêu nguyên liệu" (bậc vào). Hàng đợi khởi đầu bằng các nguyên liệu sẵn có; lấy một thứ ra thì trừ bộ đếm của các công thức dùng nó; công thức nào về 0 thì nấu được và trở thành nguyên liệu mới, vào hàng đợi.
- **Phần thưởng:** công thức nằm trong vòng lặp, hoặc cần một nguyên liệu không bao giờ có, đơn giản là **không bao giờ về 0**. Không cần phát hiện chu trình riêng.

### Kiến thức cần có trước

- Biểu diễn đồ thị có hướng bằng bảng băm từ tên đỉnh tới danh sách đỉnh kề.
- Bậc vào của đỉnh và thuật toán Kahn: [207. Course Schedule](#p0207), [210. Course Schedule II](#p0210).
- Duyệt BFS bằng hàng đợi.

### Ý tưởng và sơ đồ

Ví dụ: công thức `bread` cần `yeast, flour`; `sandwich` cần `bread, meat`; `burger` cần `sandwich, meat, bread`. Sẵn có `yeast, flour, meat`.

```mermaid
flowchart LR
    Y["yeast"] --> B["bread (cần 2)"]
    F["flour"] --> B
    B --> S["sandwich (cần 2)"]
    M["meat"] --> S
    S --> G["burger (cần 3)"]
    M --> G
    B --> G
```

Hàng đợi chạy như sau:

```mermaid
flowchart TD
    Q0["Hàng đợi: yeast, flour, meat"] --> A["Lấy yeast, flour: bread còn 0<br/>nấu bread, đưa vào hàng đợi"]
    A --> B2["Lấy meat: sandwich còn 1, burger còn 2"]
    B2 --> C["Lấy bread: sandwich còn 0, burger còn 1<br/>nấu sandwich"]
    C --> D["Lấy sandwich: burger còn 0<br/>nấu burger"]
    D --> R(["Kết quả: bread, sandwich, burger"])
```

Nếu thêm hai công thức `x` cần `y` và `y` cần `x`, bộ đếm của chúng mãi là 1: không ai đẩy chúng vào hàng đợi, nên chúng tự động bị loại.

### Các bước giải

1. Với mỗi công thức `r`: `need[r] = số nguyên liệu`; với mỗi nguyên liệu `ing` của nó, thêm `r` vào `users[ing]`.
2. Đưa toàn bộ nguyên liệu sẵn có vào hàng đợi.
3. Lấy từng phần tử ra; với mỗi công thức `r` trong `users[phần tử]`, giảm `need[r]`. Khi `need[r]` về 0, ghi `r` vào kết quả và đưa `r` vào hàng đợi.
4. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O(R + I + S), với I là tổng số mục nguyên liệu: mỗi cạnh được xét một lần khi đỉnh nguồn rời hàng đợi.
- **Bộ nhớ:** O(R + I) cho bộ đếm và danh sách kề ngược.

### Sau bài này bạn nên biết

- **Dấu hiệu Kahn:** "một thứ sẵn sàng khi mọi thứ nó phụ thuộc đã sẵn sàng" là sắp xếp tô-pô bằng bộ đếm bậc vào.
- **Đảo chiều cạnh** (từ "cần gì" sang "ai dùng mình") biến bài toán đệ quy có nhớ thành một lượt BFS gọn gàng.
- Kahn **tự xử lý chu trình**: đỉnh trong chu trình không bao giờ đạt bậc vào 0. Đây cũng là cách kiểm tra đồ thị có chu trình hay không.
- Nguyên liệu không phải công thức và không có sẵn thì không bao giờ vào hàng đợi, nên mọi công thức cần nó bị chặn đúng như mong muốn.
- Đỉnh ở đây là chuỗi, nên dùng bảng băm thay vì mảng chỉ số.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): cùng mô hình phụ thuộc, chỉ hỏi có hoàn thành được tất cả hay không.
- [210. Course Schedule II](#p0210): trả về luôn thứ tự tô-pô, đúng thứ tự Kahn sinh ra.
- [802. Find Eventual Safe States](#p0802): tìm các đỉnh không dẫn vào chu trình, giải bằng Kahn trên đồ thị đảo chiều.
- [1203. Sort Items by Groups Respecting Dependencies](#p1203): sắp xếp tô-pô hai tầng, giữa các nhóm và bên trong mỗi nhóm.

### Bài liên quan (cùng tag)

- [1857. Largest Color Value in a Directed Graph](#p1857) (Directed Acyclic Graph, Graph Theory, Hash Table, String, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [851. Loud and Rich](#p0851) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [2050. Parallel Courses III](#p2050) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246) (Array, Graph Theory, String, Topological Sort)

---

## <a id="p2127"></a>2127. Maximum Employees to Be Invited to a Meeting

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/) · [Lời giải 4 ngôn ngữ](../../hard/2127-maximum-employees-to-be-invited-to-a-meeting/)

### Bài toán hỏi gì

Mỗi nhân viên có đúng một đồng nghiệp yêu thích (không phải chính mình) và chỉ dự họp nếu được ngồi **cạnh** người đó ở một bàn tròn. Hãy tìm số nhân viên lớn nhất có thể mời sao cho ai cũng ngồi cạnh người mình yêu thích.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con và mọi cách xếp chỗ: không tưởng.
- **Mô hình hoá:** vẽ mũi tên từ mỗi người tới người họ thích. Mỗi đỉnh có **đúng một** cạnh đi ra, nên đồ thị là **đồ thị hàm** (functional graph): mỗi thành phần liên thông là **một chu trình** với các cây treo vào nó.
- **Câu hỏi then chốt:** một bàn hợp lệ trông như thế nào? Mỗi ghế chỉ có hai hàng xóm, nên có đúng hai kiểu bàn:
  1. **Một chu trình dài ≥ 3:** mọi người ngồi theo vòng, ai cũng cạnh người mình thích. Hai hàng xóm của mỗi người đều đã là thành viên chu trình, nên **không ai khác chen vào được**, và cả bàn chỉ chứa được một chu trình như vậy. Ta lấy chu trình dài nhất.
  2. **Cặp thích nhau (chu trình độ dài 2):** `a` và `b` ngồi cạnh nhau là đủ cho cả hai, nên mỗi người còn **một bên trống**. Bên `a` có thể nối một chuỗi dài nhất những người "chỉ vào" `a` (mỗi người ngồi cạnh người mình thích), tương tự bên `b`. Kết quả là một **đoạn thẳng** mà hai đầu không cần ai cả, nên đoạn của **mọi cặp** có thể xếp nối nhau quanh cùng một bàn.
- Đáp án = `max(chu trình dài nhất có độ dài ≥ 3, tổng theo mọi cặp của (2 + chuỗi dài nhất vào a + chuỗi dài nhất vào b))`.
- **Tính chuỗi dài nhất thế nào?** Bóc dần các lá bằng **sắp xếp tô-pô** (thuật toán Kahn): đỉnh có bậc vào 0 không nằm trên chu trình; khi gỡ nó, truyền `chain[v] = max(chain[v], chain[u] + 1)` sang đỉnh nó thích. Những đỉnh không bao giờ bị gỡ chính là các đỉnh trên chu trình, và `chain` của chúng là độ dài nhánh cây dài nhất đi vào.

### Kiến thức cần có trước

- Sắp xếp tô-pô bằng bậc vào (Kahn), như [207. Course Schedule](#p0207).
- Cấu trúc đồ thị hàm: mỗi thành phần có đúng một chu trình.
- Quy hoạch động trên DAG: độ dài đường đi dài nhất.

### Ý tưởng và sơ đồ

Ví dụ `favorite = [3, 0, 1, 4, 1]`: chu trình `0 → 3 → 4 → 1 → 0` dài 4, đỉnh 2 treo vào 1.

```mermaid
flowchart LR
    N2["2"] --> N1["1"]
    N1 --> N0["0"]
    N0 --> N3["3"]
    N3 --> N4["4"]
    N4 --> N1
```

Đỉnh 2 bị bóc (bậc vào 0); còn lại một chu trình độ dài 4 ≥ 3, không có cặp nào, nên đáp án là 4. Đỉnh 2 không thể vào bàn vì cả hai bên của 1 đã có người trong chu trình.

Kiểu bàn thứ hai, ví dụ `favorite = [1, 0, 0, 2, 1, 4]`: cặp `0 ↔ 1`, chuỗi `3 → 2 → 0` và `5 → 4 → 1`:

```mermaid
flowchart LR
    N3["3"] --> N2["2"] --> N0["0"]
    N0 <--> N1["1"]
    N5["5"] --> N4["4"] --> N1
```

Xếp thành đoạn thẳng `3 - 2 - 0 - 1 - 4 - 5`: 6 người, cả hai đầu (3 và 5) đều ngồi cạnh người mình thích. Nhiều đoạn như vậy nối nhau được quanh cùng một bàn.

Toàn bộ thuật toán:

```mermaid
flowchart TD
    A["Tính bậc vào"] --> B["Đưa đỉnh bậc vào 0 vào hàng đợi"]
    B --> C["Lấy u, v = favorite[u]<br/>chain[v] = max(chain[v], chain[u] + 1)<br/>giảm bậc vào của v"]
    C --> D{"Hàng đợi rỗng?"}
    D -- "Chưa" --> C
    D -- "Rồi" --> E["Mỗi đỉnh còn lại: đi hết chu trình, đo độ dài L"]
    E --> F{"L == 2?"}
    F -- "Có" --> G["pairs += 2 + chain[a] + chain[b]"]
    F -- "Không" --> H["best = max(best, L)"]
    G --> R(["Trả về max(best, pairs)"])
    H --> R
```

### Các bước giải

1. Tính bậc vào của mọi đỉnh; đưa các đỉnh bậc vào 0 vào hàng đợi.
2. Lấy `u` ra, cập nhật `chain[favorite[u]]`, giảm bậc vào của `favorite[u]` và đưa vào hàng đợi khi về 0.
3. Duyệt các đỉnh còn bậc vào > 0: đi vòng theo `favorite`, đặt bậc vào về 0 để đánh dấu đã thăm, đếm độ dài `L`.
4. `L == 2` thì cộng `2 + chain[i] + chain[favorite[i]]` vào tổng các cặp; ngược lại cập nhật chu trình dài nhất.
5. Trả về giá trị lớn hơn.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh bị bóc hoặc được đi qua trên chu trình đúng một lần.
- **Bộ nhớ:** O(n) cho bậc vào, `chain` và hàng đợi.

### Sau bài này bạn nên biết

- "Mỗi phần tử trỏ tới đúng một phần tử khác" ⇒ **đồ thị hàm**: chu trình + cây treo. Rất nhiều bài khó quy về cấu trúc này.
- **Bóc lá bằng Kahn** vừa tách được các đỉnh chu trình, vừa tính DP độ sâu cây theo thứ tự tô-pô.
- Phân tích theo **hình dạng lời giải** (vòng tròn kín hay đoạn thẳng mở) trước khi lập trình; chi tiết "các đoạn của mọi cặp cộng dồn được, còn chu trình lớn chỉ lấy một" là bẫy chính của bài.
- Đánh dấu đã thăm bằng cách đặt bậc vào về 0 giúp tiết kiệm một mảng.

### Bài nâng cao gợi ý

- [207. Course Schedule](#p0207): sắp xếp tô-pô cơ bản, phát hiện chu trình.
- [2360. Longest Cycle in a Graph](#p2360): tìm chu trình dài nhất trong đồ thị mỗi đỉnh có tối đa một cạnh ra.
- [802. Find Eventual Safe States](#p0802): bóc đỉnh theo bậc (trên đồ thị đảo) để tách phần không thuộc chu trình.
- [2050. Parallel Courses III](#p2050): DP đường đi dài nhất theo thứ tự tô-pô.

### Bài liên quan (cùng tag)

- [2876. Count Visited Nodes in a Directed Graph](#p2876) (Depth-First Search, Dynamic Programming, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [2360. Longest Cycle in a Graph](#p2360) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)

---

## <a id="p2146"></a>2146. K Highest Ranked Items Within a Price Range

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/) · [Lời giải 4 ngôn ngữ](../../medium/2146-k-highest-ranked-items-within-a-price-range/)

### Bài toán hỏi gì

Một lưới gồm tường (0), ô trống (1) và ô có hàng (số lớn hơn 1 là giá). Từ ô xuất phát, đi bốn hướng, hãy tìm tối đa `k` món hàng đi tới được và có giá trong một khoảng cho trước, xếp hạng theo: quãng đường ngắn hơn, rồi giá thấp hơn, rồi hàng nhỏ hơn, rồi cột nhỏ hơn. Trả về vị trí của chúng theo thứ hạng.

### Cách nghĩ

- **Ngây thơ:** BFS toàn bộ lưới để có khoảng cách mọi ô, gom mọi món hợp lệ thành bộ `(khoảng cách, giá, hàng, cột)`, sắp xếp rồi lấy `k` món đầu. Đúng, O(RC log RC), chấp nhận được, nhưng luôn duyệt hết lưới.
- **Quan sát:** khoá xếp hạng đầu tiên là **khoảng cách ngắn nhất trên lưới không trọng số**, chính là thứ BFS sinh ra theo thứ tự tăng dần. Nếu BFS **theo từng tầng**, mọi ô trong một tầng có cùng khoảng cách, nên trong tầng chỉ cần sắp theo `(giá, hàng, cột)`.
- Các tầng ra đời theo khoảng cách tăng dần, vì vậy ta nối kết quả của từng tầng vào đáp án và **dừng ngay** khi đủ `k` món, không phải duyệt phần còn lại của lưới.
- Bẫy nhỏ: giá trị 1 là ô trống, không phải hàng, kể cả khi khoảng giá bắt đầu từ 1.

### Kiến thức cần có trước

- BFS trên lưới, xem [1091. Shortest Path in Binary Matrix](#p1091).
- BFS theo tầng (xử lý cả hàng đợi của một mức trước khi sang mức sau).
- Sắp xếp theo nhiều khoá (so sánh bộ / tuple).

### Ý tưởng và sơ đồ

Vòng lặp chính, mỗi lượt là một tầng khoảng cách:

```mermaid
flowchart TD
    S["level = ô xuất phát<br/>đánh dấu đã thăm"] --> Q{"level rỗng<br/>hoặc đã đủ k?"}
    Q -- "Có" --> R(["Trả về kết quả"])
    Q -- "Không" --> F["Lọc ô có giá trong khoảng, khác 1"]
    F --> SO["Sắp theo (giá, hàng, cột)<br/>nối vào kết quả tới khi đủ k"]
    SO --> N["Tầng kế: hàng xóm chưa thăm, không phải tường"]
    N --> Q
```

Ví dụ lưới `[[1,2,0,1],[1,3,0,1],[0,2,5,1]]`, giá `[2, 5]`, xuất phát `(0,0)`, `k = 3`:

```mermaid
flowchart LR
    L0["Tầng 0: (0,0) giá 1, bỏ"] --> L1["Tầng 1: (0,1) giá 2, (1,0) trống"]
    L1 --> L2["Tầng 2: (1,1) giá 3"]
    L2 --> L3["Tầng 3: (2,1) giá 2"]
    L3 --> R(["(0,1), (1,1), (2,1): đủ 3"])
```

Món ở `(2,2)` giá 5 cũng hợp lệ nhưng ở tầng 4, ta đã dừng trước đó.

### Các bước giải

1. Đánh dấu ô xuất phát; `level = [start]`, `result = []`.
2. Khi `level` khác rỗng và `result` chưa đủ `k`:
   - Lọc các ô trong `level` có giá trị khác 1 và nằm trong `[low, high]`; sắp theo `(giá, hàng, cột)`; nối vào `result` cho tới khi đủ `k`.
   - Tạo tầng kế từ các hàng xóm chưa thăm, không phải tường; đánh dấu đã thăm khi đưa vào.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(RC log RC) trong trường hợp xấu nhất do sắp xếp; phần BFS là O(RC).
- **Bộ nhớ:** O(RC) cho mảng đã thăm và các tầng.

### Sau bài này bạn nên biết

- BFS theo tầng biến khoá "khoảng cách" thành **thứ tự tự nhiên**, chỉ còn sắp các khoá phụ trong từng tầng.
- Đánh dấu đã thăm **khi đưa vào hàng đợi**, không phải khi lấy ra, để tránh một ô vào hàng đợi nhiều lần.
- Đọc kỹ ý nghĩa giá trị đặc biệt (ô 1 là sàn trống) để không tính nhầm.
- Có thể thay sắp xếp bằng heap kích thước `k` nếu cần tối ưu thêm.

### Bài nâng cao gợi ý

- [542. 01 Matrix](#p0542): BFS đa nguồn để có khoảng cách cho mọi ô.
- [1926. Nearest Exit from Entrance in Maze](#p1926): BFS từ một ô, dừng ở mục tiêu gần nhất.
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692): lấy top k với khoá phụ phá hoà, có thể làm bằng heap.

### Bài liên quan (cùng tag)

- [2503. Maximum Number of Points From Grid Queries](#p2503) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [407. Trapping Rain Water II](#p0407) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [675. Cut Off Trees for Golf Event](#p0675) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)
- [1263. Minimum Moves to Move a Box to Their Target Location](#p1263) (Array, Breadth-First Search, Heap (Priority Queue), Matrix)

---

## <a id="p2192"></a>2192. All Ancestors of a Node in a Directed Acyclic Graph

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) · [Lời giải 4 ngôn ngữ](../../medium/2192-all-ancestors-of-a-node-in-a-directed-acyclic-graph/)

### Bài toán hỏi gì

Cho một đồ thị có hướng không chu trình (DAG) với các đỉnh `0..n-1`. Với mỗi đỉnh, liệt kê tất cả các đỉnh có đường đi tới nó (tổ tiên của nó), theo thứ tự tăng dần.

### Cách nghĩ

- **Hướng thứ nhất: đi ngược.** Với mỗi đỉnh `v`, duyệt ngược các cạnh để tìm mọi đỉnh tới được `v`, rồi sắp xếp. Đúng, nhưng phải sắp xếp n danh sách.
- **Hướng thứ hai: gộp theo thứ tự tô-pô.** Tổ tiên của `v` = các cha trực tiếp cộng tổ tiên của các cha. Dùng tập hợp để gộp, cuối cùng vẫn phải sắp xếp, và tốn bộ nhớ cho các tập.
- **Đổi góc nhìn:** "`a` là tổ tiên của `v`" tương đương "`v` đi tới được từ `a`". Vậy hãy chạy DFS **xuôi** từ từng đỉnh `a` và ghi `a` vào danh sách của mọi đỉnh mà nó chạm tới.
- Điểm đẹp: nếu chạy lần lượt `a = 0, 1, 2, ...` thì mỗi danh sách nhận tổ tiên **theo thứ tự tăng dần một cách tự nhiên**, không cần sắp xếp. Mảng `seen` riêng cho mỗi lượt DFS bảo đảm không ghi trùng.
- Với n ≤ 1000 và số cạnh ≤ 2000, n lượt duyệt O(n + m) là hoàn toàn chấp nhận được.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- DFS/BFS lặp bằng ngăn xếp hoặc hàng đợi, có đánh dấu đã thăm.
- Khái niệm DAG và thứ tự tô-pô, như trong [207. Course Schedule](#p0207) và [210. Course Schedule II](#p0210).

### Ý tưởng và sơ đồ

Một DAG nhỏ:

```mermaid
flowchart LR
    N0(("0")) --> N3(("3"))
    N0 --> N4(("4"))
    N1(("1")) --> N3
    N2(("2")) --> N4
    N3 --> N5(("5"))
    N3 --> N6(("6"))
    N4 --> N6
```

Lần lượt chạy DFS từ 0, 1, 2 và ghi chủ của lượt duyệt vào các đỉnh chạm được:

```mermaid
flowchart TD
    A["DFS từ 0: chạm 3, 4, 5, 6<br/>ghi 0 vào danh sách của chúng"] --> B["DFS từ 1: chạm 3, 5, 6<br/>ghi 1"]
    B --> C["DFS từ 2: chạm 4, 6<br/>ghi 2"]
    C --> D["DFS từ 3: chạm 5, 6<br/>ghi 3"]
    D --> E["DFS từ 4: chạm 6<br/>ghi 4"]
    E --> R(["Đỉnh 6: [0, 1, 2, 3, 4], đã tăng dần"])
```

### Các bước giải

1. Dựng danh sách kề theo chiều cạnh.
2. Với `src` từ `0` đến `n - 1`: chạy DFS lặp từ `src`, đánh dấu `seen[v] = src` khi gặp đỉnh mới.
3. Mỗi đỉnh mới `v` gặp được: thêm `src` vào `result[v]`.
4. Trả về `result`.

Mẹo cài đặt: thay vì tạo mảng `seen` mới cho mỗi lượt, lưu **mã lượt duyệt** vào `seen[v]`; `seen[v] == src` nghĩa là đã thăm trong lượt này.

### Độ phức tạp

- **Thời gian:** O(n · (n + m)): mỗi đỉnh là gốc của một lượt duyệt.
- **Bộ nhớ:** O(n + m) cho đồ thị, cộng O(n²) cho kết quả trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- **Đảo quan hệ** (tổ tiên ↔ khả năng tới được) có thể biến bài toán khó thành duyệt đồ thị đơn giản.
- **Thứ tự duyệt gốc quyết định thứ tự kết quả**: chọn khéo thì không cần sắp xếp.
- Kỹ thuật đánh dấu bằng mã lượt duyệt giúp tránh khởi tạo lại mảng n lần.
- Khi đồ thị lớn hơn nhiều, cân nhắc bitset hoặc gộp theo thứ tự tô-pô để giảm chi phí.

### Bài nâng cao gợi ý

- [1462. Course Schedule IV](#p1462): truy vấn "a có phải tiền đề của b" chính là quan hệ tổ tiên.
- [797. All Paths From Source to Target](#p0797): duyệt mọi đường đi trong DAG.
- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): các đỉnh không có tổ tiên nào.
- [210. Course Schedule II](#p0210): sắp xếp tô-pô, nền tảng cho cách gộp tổ tiên theo thứ tự.

### Bài liên quan (cùng tag)

- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1203. Sort Items by Groups Respecting Dependencies](#p1203) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [797. All Paths From Source to Target](#p0797) (Breadth-First Search, Depth-First Search, Directed Acyclic Graph, Graph Theory)

---

## <a id="p2203"></a>2203. Minimum Weighted Subgraph With the Required Paths

**Độ khó:** Khó · **Tag:** Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/) · [Lời giải 4 ngôn ngữ](../../hard/2203-minimum-weighted-subgraph-with-the-required-paths/)

### Bài toán hỏi gì

Cho đồ thị **có hướng**, trọng số dương, cùng ba đỉnh `src1`, `src2`, `dest`. Chọn một tập cạnh có tổng trọng số nhỏ nhất sao cho cả `src1` lẫn `src2` đều đi tới được `dest` chỉ bằng các cạnh đã chọn. Trả về tổng đó, hoặc -1 nếu không làm được.

### Cách nghĩ

- **Ngây thơ:** cộng đường ngắn nhất `src1 → dest` với `src2 → dest`. Sai, vì hai đường có thể **dùng chung** cạnh, và cạnh chung chỉ được tính một lần. Đi chung một đoạn dài có thể rẻ hơn hai đường riêng.
- **Câu hỏi mấu chốt:** lời giải tối ưu có hình dạng gì? Nếu hai đường đã gặp nhau ở một đỉnh `m`, thì từ `m` trở đi chúng nên đi chung hoàn toàn (đi riêng chỉ tốn thêm). Vậy lời giải tối ưu có dạng chữ **Y**: `src1 → m`, `src2 → m`, rồi `m → dest`.
- Ta không biết `m` là đỉnh nào, nhưng có thể **thử mọi `m`**, miễn là biết nhanh ba khoảng cách:
  - `d1[m]`: ngắn nhất từ `src1` tới `m`, một lần Dijkstra từ `src1`;
  - `d2[m]`: ngắn nhất từ `src2` tới `m`, một lần Dijkstra từ `src2`;
  - `d3[m]`: ngắn nhất từ `m` **tới** `dest`. Đây là "nhiều nguồn, một đích"; mẹo là **đảo chiều mọi cạnh** rồi chạy Dijkstra từ `dest`.
- Ba lần Dijkstra cho mọi thứ cần thiết; đáp án là `min(d1[m] + d2[m] + d3[m])`.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên (min-heap), như ở [743. Network Delay Time](#p0743).
- Biểu diễn đồ thị bằng danh sách kề, và đồ thị đảo chiều.
- Tràn số: tổng có thể tới khoảng 3 · 10^10, cần `long` trong C#.

### Ý tưởng và sơ đồ

Hình dạng chữ Y của lời giải:

```mermaid
flowchart LR
    S1["src1"] -- "d1[m]" --> M["m (điểm gặp)"]
    S2["src2"] -- "d2[m]" --> M
    M -- "d3[m]<br/>(Dijkstra từ dest<br/>trên đồ thị đảo)" --> D["dest"]
```

`m` có thể trùng `src1`, `src2` hoặc `dest`: ví dụ khi `src2` nằm trên đường từ `src1` tới `dest` thì `m = src2` và `d2[m] = 0`.

Ví dụ nhỏ: cạnh `0→2 (1)`, `1→2 (1)`, `2→3 (10)`, `0→3 (4)`, `1→3 (4)`, với `src1 = 0`, `src2 = 1`, `dest = 3`:

```mermaid
flowchart TD
    A["m = 2: d1 = 1, d2 = 1, d3 = 10<br/>tổng 12"] --> R(["Nhỏ nhất: 8"])
    B["m = 3: d1 = 4, d2 = 4, d3 = 0<br/>tổng 8"] --> R
    C["m = 0: d2 = ∞<br/>bỏ qua"] -.-> R
```

Ở đây đi chung qua đỉnh 2 lại đắt hơn đi riêng, và việc thử mọi `m` tự động chọn đúng.

### Các bước giải

1. Dựng danh sách kề `fwd` và danh sách kề đảo `rev`.
2. Chạy Dijkstra từ `src1` và `src2` trên `fwd`, từ `dest` trên `rev`.
3. Với mỗi đỉnh `m` mà cả ba khoảng cách hữu hạn, cập nhật `best = min(best, d1[m] + d2[m] + d3[m])`.
4. Trả về `best`, hoặc -1 nếu không có đỉnh nào thoả.

### Độ phức tạp

- **Thời gian:** O((n + E) log E) cho ba lần Dijkstra, cộng O(n) để thử mọi `m`.
- **Bộ nhớ:** O(n + E) cho hai danh sách kề và các mảng khoảng cách.

### Sau bài này bạn nên biết

- **Đảo chiều đồ thị** biến bài "từ mọi đỉnh tới một đích" thành "từ một nguồn tới mọi đỉnh".
- Mẫu **"chạy nhiều lần từ các điểm đặc biệt rồi ghép tại một đỉnh trung gian"** rất mạnh: thay vì tìm cấu trúc phức tạp, hãy đoán hình dạng lời giải tối ưu rồi liệt kê điểm nối.
- Trong Dijkstra dùng heap, bỏ qua phần tử lấy ra nếu khoảng cách của nó đã cũ (`d > dist[u]`).
- Cẩn thận với giá trị vô cực: trong C#, cộng ba `long.MaxValue` sẽ tràn; hãy kiểm tra hữu hạn trước khi cộng hoặc dùng vô cực nhỏ hơn.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản từ một nguồn.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kèm đếm số đường ngắn nhất.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): khoảng cách giữa mọi cặp đỉnh.
- [2045. Second Minimum Time to Reach Destination](#p2045): biến thể đường đi ngắn thứ hai.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2242"></a>2242. Maximum Score of a Node Sequence

**Độ khó:** Khó · **Tag:** Array, Graph Theory, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-of-a-node-sequence/) · [Lời giải 4 ngôn ngữ](../../hard/2242-maximum-score-of-a-node-sequence/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng, mỗi đỉnh có một điểm. Tìm một đường đi gồm **đúng 4 đỉnh phân biệt** (hai đỉnh liền kề phải có cạnh nối) có tổng điểm lớn nhất. Nếu không tồn tại thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ 4 đỉnh, hoặc từ mỗi đỉnh đi DFS độ sâu 3. Với 5 × 10^4 đỉnh và cạnh, số đường đi có thể bùng nổ (một đỉnh bậc cao tạo ra rất nhiều cặp).
- **Câu hỏi then chốt 1: cố định cái gì?** Đường `x − a − b − y` có một **cạnh ở giữa** `(a, b)`. Nếu liệt kê cạnh giữa (chỉ E cạnh), việc còn lại là chọn `x` kề `a` và `y` kề `b`.
- Nhưng thử mọi cặp hàng xóm vẫn có thể là O(bậc²) cho mỗi cạnh. **Câu hỏi then chốt 2: cần xét bao nhiêu ứng viên?** Các ràng buộc chỉ là: `x ≠ b`, `y ≠ a`, `x ≠ y`. Với `x`, chỉ có **tối đa 2 đỉnh bị cấm** (`b` và `y`). Vậy trong **3 hàng xóm điểm cao nhất** của `a`, luôn còn ít nhất một đỉnh hợp lệ, và nó tốt ít nhất bằng mọi lựa chọn hợp lệ khác. Lập luận tương tự cho `y`.
- Kết luận: mỗi đỉnh chỉ cần giữ **top 3 hàng xóm** theo điểm, mỗi cạnh chỉ cần 3 × 3 = 9 phép thử.

### Kiến thức cần có trước

- Danh sách kề của đồ thị vô hướng.
- Sắp xếp theo khóa, hoặc giữ k phần tử lớn nhất.
- Kỹ thuật **liệt kê phần trung tâm** của một cấu trúc (cạnh giữa, đỉnh giữa) rồi mở rộng hai phía.

### Ý tưởng và sơ đồ

Cấu trúc của đường đi 4 đỉnh, với cạnh giữa được liệt kê:

```mermaid
flowchart LR
    X["x<br/>top 3 hàng xóm của a<br/>x ≠ b, x ≠ y"] --- A["a"]
    A --- B["b"]
    B --- Y["y<br/>top 3 hàng xóm của b<br/>y ≠ a, y ≠ x"]
```

Vì sao 3 là đủ: các đỉnh có thể bị cấm đối với `x` chỉ có `b` và `y`.

```mermaid
flowchart TD
    T["Top 3 hàng xóm của a:<br/>n1 ≥ n2 ≥ n3"] --> Q{"Bao nhiêu đỉnh bị cấm?"}
    Q -- "tối đa 2 (b và y)" --> K["Ít nhất 1 trong n1, n2, n3 hợp lệ"]
    K --> O(["Đỉnh hợp lệ tốt nhất<br/>luôn nằm trong top 3"])
```

Ví dụ `scores = [5, 2, 9, 8, 4]`, các cạnh `0-1, 1-2, 2-3, 0-2, 1-3, 2-4`. Xét cạnh giữa `(0, 2)`: hàng xóm của 0 là {1, 2}, bỏ 2 còn `x = 1`; hàng xóm của 2 xếp theo điểm là 3 (8), 0 (5), 4 (4), bỏ 0 còn `y = 3`. Đường `1 − 0 − 2 − 3` có tổng 2 + 5 + 9 + 8 = 24, là đáp án.

### Các bước giải

1. Xây danh sách kề; với mỗi đỉnh, sắp xếp hàng xóm theo điểm giảm dần và chỉ giữ 3 đỉnh đầu.
2. Với mỗi cạnh `(a, b)`:
   - Với mỗi `x` trong `top[a]` mà `x ≠ b`,
   - với mỗi `y` trong `top[b]` mà `y ≠ a` và `y ≠ x`,
   - cập nhật đáp án với `scores[x] + scores[a] + scores[b] + scores[y]`.
3. Trả về đáp án (giữ -1 nếu không tìm được đường nào).

### Độ phức tạp

- **Thời gian:** O(E log E) cho việc sắp xếp danh sách kề (có thể O(E) nếu chỉ chọn top 3), cộng O(E) cho 9 phép thử mỗi cạnh.
- **Bộ nhớ:** O(V + E) cho danh sách kề.

### Sau bài này bạn nên biết

- Với đường đi / cấu trúc có độ dài cố định, **liệt kê phần ở giữa** thường giảm độ phức tạp nhiều nhất.
- Mẫu "**chỉ cần top k ứng viên**": nếu mỗi lựa chọn bị cấm bởi tối đa `k − 1` phần tử khác, giữ `k` ứng viên tốt nhất là đủ để không bỏ lỡ tối ưu.
- Nhớ kiểm tra đủ các điều kiện phân biệt (`x ≠ b`, `y ≠ a`, `x ≠ y`); thiếu một điều kiện sẽ tạo ra "đường đi" lặp đỉnh.
- Tổng tối đa 4 × 10^8 vẫn nằm trong `int` 32 bit.

### Bài nâng cao gợi ý

- [1615. Maximal Network Rank](#p1615): liệt kê cặp đỉnh và dùng bậc, cũng chỉ cần xét vài ứng viên bậc cao nhất.
- [1761. Minimum Degree of a Connected Trio in a Graph](#p1761): tìm cấu trúc 3 đỉnh trong đồ thị bằng cách liệt kê cạnh và đỉnh thứ ba.

### Bài liên quan (cùng tag)

- [332. Reconstruct Itinerary](#p0332) (Array, Graph Theory, Sorting)
- [1311. Get Watched Videos by Your Friends](#p1311) (Array, Graph Theory, Sorting)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Sorting)
- [1697. Checking Existence of Edge Length Limited Paths](#p1697) (Array, Graph Theory, Sorting)
- [1782. Count Pairs Of Nodes](#p1782) (Array, Graph Theory, Sorting)
- [2094. Finding 3-Digit Even Numbers](01-mang-va-bang-bam.md#p2094) (Array, Enumeration, Sorting)

---

## <a id="p2258"></a>2258. Escape the Spreading Fire

**Độ khó:** Khó · **Tag:** Array, Binary Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/escape-the-spreading-fire/) · [Lời giải 4 ngôn ngữ](../../hard/2258-escape-the-spreading-fire/)

### Bài toán hỏi gì

Trên lưới gồm cỏ, lửa và tường, bạn đứng ở góc trên trái và cần tới nhà an toàn ở góc dưới phải. Mỗi phút bạn đi một bước, sau đó lửa lan sang mọi ô cỏ kề bên. Hỏi bạn có thể đứng chờ ở vị trí xuất phát nhiều nhất bao nhiêu phút mà vẫn thoát được: trả về `-1` nếu không thể thoát, `10^9` nếu chờ bao lâu cũng được. Tới nhà an toàn cùng lúc với lửa vẫn tính là thoát, còn ở các ô khác bạn phải tới trước lửa.

### Cách nghĩ

- **Ngây thơ:** thử từng thời gian chờ `t`, mỗi lần mô phỏng lửa và người. Mỗi lần mô phỏng O(m·n), số giá trị `t` cũng tới O(m·n): quá chậm.
- **Bước một, nhận ra tính đơn điệu:** chờ `t` phút mà thoát được thì chờ ít hơn cũng thoát được. Vậy có thể **tìm kiếm nhị phân trên `t`**, mỗi lần kiểm tra bằng BFS. Đó là lời giải phổ biến, O(m·n·log(m·n)).
- **Bước hai, bỏ hẳn tìm kiếm nhị phân:** lửa lan không phụ thuộc vào bạn. Một BFS đa nguồn từ mọi ô lửa cho `fire[c]` = phút lửa tới ô `c`. Một BFS từ ô xuất phát cho `me[c]` = thời gian đi bộ ngắn nhất tới `c`.
- **Câu hỏi then chốt:** nếu chờ `slack = fire[đích] - me[đích]` phút rồi đi theo đường ngắn nhất, lửa có thể chặn bạn ở giữa đường không? Giả sử lửa tới ô `c` trên đường không muộn hơn bạn. Lửa từ `c` đi tiếp tới đích mất không quá `dist(c, đích)`, đúng bằng quãng bạn còn phải đi. Vậy lửa tới đích không muộn hơn bạn, mâu thuẫn với việc đích còn dư thời gian. Nghĩa là trên đường ngắn nhất, **chỉ có thể "hoà" với lửa ở ô ngay trước đích**.
- Hoà ở ô trước đích là không được phép (chỉ đích mới cho hoà). Đích có đúng hai ô kề (trên và trái). Nếu đi vào qua một ô kề mà lửa tới đó **muộn hơn hẳn** so với độ dư `slack`, ta dùng được trọn `slack`. Nếu không, lửa bám sát ngay sau lưng ở bước cuối và phải chờ bớt một phút: `slack - 1`.

### Kiến thức cần có trước

- BFS trên lưới, đặc biệt **BFS đa nguồn**, xem [994. Rotting Oranges](#p0994).
- Tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu (lời giải thay thế).
- Lập luận bất đẳng thức tam giác trên khoảng cách BFS: `dist(a, c) <= dist(a, b) + dist(b, c)`.

### Ý tưởng và sơ đồ

Toàn bộ quyết định sau hai lượt BFS:

```mermaid
flowchart TD
    A["BFS lửa: fire[c]<br/>BFS người: me[c]"] --> B{"me[đích] = INF?"}
    B -- "Có" --> M1(["-1"])
    B -- "Không" --> C{"fire[đích] = INF?"}
    C -- "Có" --> BIG(["10^9"])
    C -- "Không" --> D["slack = fire[đích] - me[đích]"]
    D --> E{"slack < 0?"}
    E -- "Có" --> M2(["-1"])
    E -- "Không" --> F{"Có ô kề đích với<br/>fire - me > slack?"}
    F -- "Có" --> S(["slack"])
    F -- "Không" --> S1(["slack - 1"])
```

Ví dụ nhỏ (S xuất phát, D đích, F lửa, W tường):

```
S . .
. W .
F W D
```

```mermaid
flowchart LR
    A["Người: tới D sau 4 bước<br/>Lửa: F → trái giữa → S → ... → D lúc 6"] --> B["slack = 6 - 4 = 2"]
    B --> C["Ô kề duy nhất là ô trên D:<br/>me = 3, fire = 5, chênh 2"]
    C --> D{"2 > slack = 2?"}
    D -- "Không" --> E(["Đáp án 2 - 1 = 1"])
```

Chờ 2 phút thì bạn và lửa cùng bước vào ô ngay trên đích ở phút 5: không được phép. Chờ 1 phút thì kịp.

Vì sao "lửa không bao giờ tới đích" nghĩa là an toàn mãi mãi? Mọi ô trên đường đi của bạn đều nối với đích qua cỏ; nếu lửa chạm được một ô trong đó thì cũng lan được tới đích.

### Các bước giải

1. BFS đa nguồn từ mọi ô lửa (chỉ đi qua cỏ) để có `fire`; BFS từ `(0, 0)` để có `me`; ô không tới được mang giá trị INF.
2. Không tới được đích: trả về `-1`. Lửa không tới đích: trả về `10^9`.
3. Tính `slack`; âm thì trả về `-1`.
4. Với hai ô kề đích, nếu ô đó người tới được và `fire - me > slack`, trả về `slack`.
5. Ngược lại trả về `slack - 1` (có thể bằng `-1`, vẫn đúng nghĩa).

### Độ phức tạp

- **Thời gian:** O(m·n): hai lượt BFS và vài phép so sánh.
- **Bộ nhớ:** O(m·n) cho hai bảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- **Tách các tác nhân độc lập:** lửa không phụ thuộc người, nên tính trước thời điểm lửa tới mọi ô bằng một BFS duy nhất.
- Khi đáp án đơn điệu, tìm kiếm nhị phân là lời giải an toàn; nhưng hãy thử hỏi tiếp "điều kiện kiểm tra có dạng đóng không" để bỏ được log.
- Cẩn thận ranh giới "tới trước" và "tới cùng lúc": chính quy tắc riêng của ô đích sinh ra trường hợp `slack - 1`.
- Dùng INF là số nguyên lớn (không dùng vô cực thực) để phép trừ `fire - me` không ra kết quả vô nghĩa.

### Bài nâng cao gợi ý

- [1765. Map of Highest Peak](#p1765): BFS đa nguồn để tính khoảng cách từ mọi ô tới nguồn gần nhất.
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812): BFS đa nguồn từ kẻ trộm rồi tìm đường tối đa hoá khoảng cách nhỏ nhất.
- [778. Swim in Rising Water](#p0778): tìm kiếm nhị phân trên thời gian kết hợp BFS, cùng kiểu "chờ bao lâu thì đi được".
- [1631. Path With Minimum Effort](#p1631): tìm kiếm nhị phân trên đáp án cho đường đi trên lưới.

### Bài liên quan (cùng tag)

- [778. Swim in Rising Water](#p0778) (Array, Binary Search, Breadth-First Search, Matrix)
- [1631. Path With Minimum Effort](#p1631) (Array, Binary Search, Breadth-First Search, Matrix)
- [1970. Last Day Where You Can Still Cross](#p1970) (Array, Binary Search, Breadth-First Search, Matrix)
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812) (Array, Binary Search, Breadth-First Search, Matrix)
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074) (Array, Binary Search, Matrix)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix)

---

## <a id="p2290"></a>2290. Minimum Obstacle Removal to Reach Corner

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/) · [Lời giải 4 ngôn ngữ](../../hard/2290-minimum-obstacle-removal-to-reach-corner/)

### Bài toán hỏi gì

Trên một lưới gồm ô trống (0) và chướng ngại (1), đi theo bốn hướng từ góc trên trái tới góc dưới phải. Hỏi phải dỡ bỏ ít nhất bao nhiêu chướng ngại để có đường đi.

### Cách nghĩ

- **Mô hình hoá:** "dỡ một chướng ngại rồi bước lên nó" chẳng khác gì **trả 1 đồng để vào ô đó**; vào ô trống thì miễn phí. Bài toán thành tìm **đường đi ngắn nhất** trên đồ thị lưới, trọng số cạnh là giá trị của ô đích: 0 hoặc 1.
- **BFS thường** không dùng được: BFS chỉ đúng khi mọi cạnh cùng trọng số.
- **Dijkstra với heap** dùng được, O(mn log(mn)). Nhưng ta có thể tốt hơn nhờ một quan sát: chỉ có **hai** loại trọng số.
- **0-1 BFS:** dùng hàng đợi hai đầu (deque). Đi qua cạnh nặng 0 thì ô mới có cùng khoảng cách với ô hiện tại, nên đẩy vào **đầu** deque; cạnh nặng 1 thì xa hơn đúng 1, đẩy vào **cuối**. Như vậy deque luôn chứa nhiều nhất hai mức khoảng cách liên tiếp và đã được sắp xếp, đúng vai trò của heap mà không tốn log.
- Có thể dừng ngay khi lấy góc đích ra khỏi deque: lúc đó khoảng cách của nó đã là tối ưu, giống Dijkstra.

### Kiến thức cần có trước

- BFS trên lưới (bốn hướng, kiểm tra biên).
- Ý tưởng của Dijkstra: lấy ra đỉnh có khoảng cách nhỏ nhất, "nới lỏng" các cạnh.
- Hàng đợi hai đầu (`deque` trong Python, `LinkedList` trong C#, vòng đệm trong JS/TS).

### Ý tưởng và sơ đồ

Quy tắc đẩy vào deque khi xét một ô láng giềng:

```mermaid
flowchart TD
    P["Lấy ô u ở đầu deque<br/>(khoảng cách d)"] --> T{"u là góc đích?"}
    T -- "Có" --> R(["Trả về d"])
    T -- "Không" --> N["Xét láng giềng v, w = grid[v]"]
    N --> B{"d + w < dist[v]?"}
    B -- "Không" --> N
    B -- "Có" --> U["dist[v] = d + w"]
    U --> W{"w = 0?"}
    W -- "Có" --> F["Đẩy v vào ĐẦU deque"]
    W -- "Không" --> L["Đẩy v vào CUỐI deque"]
```

Với lưới `[[0,1,1],[1,1,0],[1,1,0]]`, khoảng cách tốt nhất tới từng ô (số chướng ngại phải dỡ):

```mermaid
flowchart LR
    A["(0,0): 0"] --> B["(0,1): 1"]
    A --> C["(1,0): 1"]
    B --> D["(0,2): 2"]
    B --> E["(1,1): 2"]
    D --> F["(1,2): 2<br/>ô trống, miễn phí"]
    F --> G["(2,2): 2<br/>ô trống, miễn phí"]
    G --> R(["Đáp án: 2"])
```

Hai ô trống cuối cột phải được đẩy vào **đầu** deque nên được xử lý ngay ở mức khoảng cách 2, trước mọi ô ở mức 3.

### Các bước giải

1. `dist` = vô cùng, trừ `dist[0][0] = 0`; đẩy ô xuất phát vào deque.
2. Lấy ô ở đầu deque; nếu là góc đích thì trả về khoảng cách của nó.
3. Với mỗi láng giềng trong lưới, chi phí vào là `grid[v]`. Nếu cải thiện được `dist[v]`, cập nhật và đẩy vào đầu (chi phí 0) hoặc cuối (chi phí 1).
4. Lặp tới khi deque rỗng.

### Độ phức tạp

- **Thời gian:** O(m·n): mỗi ô vào deque nhiều nhất hai lần, mỗi lần xét 4 láng giềng.
- **Bộ nhớ:** O(m·n) cho mảng khoảng cách và deque.

### Sau bài này bạn nên biết

- Nhiều bài "ít thao tác nhất trên lưới" thực chất là **đường đi ngắn nhất** với trọng số nằm ở ô đích.
- Trọng số chỉ gồm 0 và 1 thì dùng **0-1 BFS** thay cho Dijkstra: đơn giản hơn và bỏ được log.
- Một ô có thể được đẩy hai lần (lần đầu qua cạnh 1, sau đó tốt hơn qua cạnh 0); điều kiện `d + w < dist[v]` lo việc này, không cần mảng "đã thăm" riêng.
- Trong JS/TS không có deque sẵn; `Array.unshift` là O(n), hãy tự viết vòng đệm.

### Bài nâng cao gợi ý

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368): 0-1 BFS kinh điển, trọng số nằm ở việc đổi hướng mũi tên.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): giới hạn số chướng ngại được phá, cần thêm chiều trạng thái.
- [1631. Path With Minimum Effort](#p1631): trọng số tuỳ ý, dùng Dijkstra.
- [778. Swim in Rising Water](#p0778): đường đi tối ưu theo kiểu "max trên đường", Dijkstra hoặc tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (0-1 BFS, Array, Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [743. Network Delay Time](#p0743) (Breadth-First Search, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Dijkstra's Algorithm, Heap (Priority Queue), Matrix)
- [1514. Path with Maximum Probability](#p1514) (Array, Dijkstra's Algorithm, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2316"></a>2316. Count Unreachable Pairs of Nodes in an Undirected Graph

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/) · [Lời giải 4 ngôn ngữ](../../medium/2316-count-unreachable-pairs-of-nodes-in-an-undirected-graph/)

### Bài toán hỏi gì

Cho đồ thị vô hướng `n` đỉnh. Đếm số cặp đỉnh khác nhau (không tính thứ tự) mà **không có đường đi** giữa chúng.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp đỉnh, chạy BFS kiểm tra đường đi: O(n² · (n + e)), không khả thi khi `n` tới 10⁵.
- **Quan sát then chốt:** hai đỉnh không tới được nhau **khi và chỉ khi** chúng thuộc hai **thành phần liên thông** khác nhau. Vậy không cần biết đường đi cụ thể, chỉ cần **kích thước** từng thành phần.
- Một thành phần cỡ `s` tạo `s · (số đỉnh ở các thành phần khác)` cặp. Để không đếm trùng, xử lý lần lượt từng thành phần và chỉ ghép với các đỉnh **còn lại chưa xét**: `s · (remaining − s)`, rồi trừ `s` khỏi `remaining`.
- **Cách khác:** tổng số cặp `n(n−1)/2` trừ đi số cặp cùng thành phần `Σ s(s−1)/2`. Hai cách cho cùng kết quả.
- Tìm thành phần bằng DFS/BFS hoặc **Union-Find**. Union-Find gọn khi đầu vào là danh sách cạnh: chỉ cần hợp nhất hai đầu mỗi cạnh.
- **Cẩn thận tràn số:** số cặp tới khoảng 5 · 10⁹, vượt `int` 32 bit.

### Kiến thức cần có trước

- Union-Find (hợp theo kích thước, nén đường đi) hoặc DFS đếm thành phần liên thông, như [130. Surrounded Regions](#p0130) hay [547. Number of Provinces](#p0547).
- Đếm tổ hợp cặp: `n(n−1)/2`.

### Ý tưởng và sơ đồ

Ví dụ `n = 7`, cạnh `0-2, 0-5, 2-4, 5-4, 1-6`: ba thành phần `{0, 2, 4, 5}`, `{1, 6}`, `{3}`.

```mermaid
flowchart LR
    subgraph C1["Thành phần cỡ 4"]
        N0["0"] --- N2["2"]
        N0 --- N5["5"]
        N2 --- N4["4"]
        N5 --- N4
    end
    subgraph C2["Thành phần cỡ 2"]
        N1["1"] --- N6["6"]
    end
    subgraph C3["Thành phần cỡ 1"]
        N3["3"]
    end
```

Cộng dồn theo "số đỉnh còn lại":

```mermaid
flowchart TD
    S["remaining = 7, pairs = 0"] --> A["Cỡ 4: remaining = 3<br/>pairs += 4 · 3 = 12"]
    A --> B["Cỡ 2: remaining = 1<br/>pairs += 2 · 1 = 2"]
    B --> C["Cỡ 1: remaining = 0<br/>pairs += 0"]
    C --> R(["Kết quả 14"])
```

### Các bước giải

1. Khởi tạo Union-Find với `parent[i] = i`, `size[i] = 1`.
2. Với mỗi cạnh `(a, b)`: hợp nhất gốc của `a` và `b` (gốc nhỏ treo vào gốc lớn).
3. `remaining = n`; với mỗi đỉnh là gốc: `remaining −= size`, `pairs += size · remaining`.
4. Trả về `pairs` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O((n + e) · α(n)), gần như tuyến tính.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Có đường đi giữa hai đỉnh" trong đồ thị vô hướng = "cùng thành phần liên thông": hãy nghĩ theo thành phần, không theo từng cặp.
- Kỹ thuật "nhân với phần còn lại" đếm cặp giữa các nhóm mà không trùng.
- Luôn ước lượng độ lớn đáp án: đếm cặp trên 10⁵ phần tử cần `long`.

### Bài nâng cao gợi ý

- [1319. Number of Operations to Make Network Connected](#p1319): đếm thành phần liên thông để biết cần nối bao nhiêu cạnh.
- [1971. Find if Path Exists in Graph](#p1971): phiên bản một cặp, cùng Union-Find.
- [547. Number of Provinces](#p0547): đếm thành phần trên ma trận kề.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p2322"></a>2322. Minimum Score After Removals on a Tree

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2322-minimum-score-after-removals-on-a-tree/)

### Bài toán hỏi gì

Cho một cây có giá trị ở mỗi đỉnh. Xóa **hai cạnh khác nhau** để cây tách thành ba thành phần; tính XOR các giá trị trong từng thành phần. Điểm là XOR lớn nhất trừ XOR nhỏ nhất. Tìm điểm nhỏ nhất qua mọi cách chọn hai cạnh.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp cạnh (O(n²) cặp), mỗi lần DFS lại để tính XOR ba phần: O(n³) = 10⁹ khi `n = 1000`. Quá chậm.
- **Quan sát 1, gốc hóa cây:** chọn đỉnh 0 làm gốc. Mỗi đỉnh khác `v` sở hữu đúng một cạnh (cạnh lên cha); xóa cạnh đó là **cắt rời cây con của `v`**. Vậy chọn hai cạnh = chọn hai đỉnh `i, j ≠ 0`.
- **Quan sát 2, XOR cây con tính trước:** một lần DFS cho `sub[v]` = XOR cây con gốc `v`, và `total = sub[0]`. Vì `x ⊕ x = 0`, có thể "trừ" một phần khỏi tổng bằng XOR.
- **Quan sát 3, chỉ có hai hình dạng:**
  - `i` là tổ tiên của `j`: ba phần là `sub[j]`, `sub[i] ⊕ sub[j]` (cây con `i` bỏ đi cây con `j`), `total ⊕ sub[i]`.
  - Hai cây con rời nhau: `sub[i]`, `sub[j]`, `total ⊕ sub[i] ⊕ sub[j]`.
- **Kiểm tra tổ tiên O(1)** bằng thời điểm vào/ra DFS: `i` là tổ tiên của `j` khi `tin[i] < tin[j]` và `tout[j] < tout[i]`. Mỗi cặp tốn O(1), tổng O(n²) ≈ 5 · 10⁵ phép, rất nhanh.
- Dùng **DFS lặp** (ngăn xếp) để cây dạng đường thẳng 1000 đỉnh không làm tràn ngăn xếp đệ quy, nhất là trong Python.

### Kiến thức cần có trước

- DFS trên cây và tính giá trị cây con theo thứ tự hậu tự, như [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Thời điểm vào/ra (Euler tour) để kiểm tra quan hệ tổ tiên.
- Tính chất XOR: `a ⊕ a = 0`, giao hoán, kết hợp, như [136. Single Number](05-toan-va-bit.md#p0136).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 5, 5, 4, 11]`, cạnh `0-1, 1-2, 1-3, 3-4`. Gốc 0; XOR cây con: `sub[4] = 11`, `sub[3] = 4 ⊕ 11 = 15`, `sub[2] = 5`, `sub[1] = 5 ⊕ 5 ⊕ 15 = 15`, `total = 1 ⊕ 15 = 14`.

```mermaid
flowchart TD
    N0["0 (giá trị 1)<br/>sub = 14"] --> N1["1 (5)<br/>sub = 15"]
    N1 --> N2["2 (5)<br/>sub = 5"]
    N1 --> N3["3 (4)<br/>sub = 15"]
    N3 --> N4["4 (11)<br/>sub = 11"]
```

Thử đủ 6 cặp đỉnh cắt:

| Cặp | Hình dạng | Ba phần XOR | Điểm |
| --- | --- | --- | --- |
| (1, 2) | 1 là tổ tiên của 2 | 5, 15 ⊕ 5 = 10, 14 ⊕ 15 = 1 | **9** |
| (1, 3) | 1 là tổ tiên của 3 | 15, 0, 1 | 15 |
| (1, 4) | 1 là tổ tiên của 4 | 11, 4, 1 | 10 |
| (2, 3) | rời nhau | 5, 15, 14 ⊕ 5 ⊕ 15 = 4 | 11 |
| (2, 4) | rời nhau | 5, 11, 0 | 11 |
| (3, 4) | 3 là tổ tiên của 4 | 11, 4, 1 | 10 |

Đáp án là 9: cắt cạnh `0-1` và `1-2`, được ba phần `{0}`, `{2}`, `{1, 3, 4}`.

Quyết định cho mỗi cặp `(i, j)`:

```mermaid
flowchart TD
    P["Cặp đỉnh (i, j)"] --> A{"i là tổ tiên của j?"}
    A -- "Có" --> X1["sub[j], sub[i] ⊕ sub[j], total ⊕ sub[i]"]
    A -- "Không" --> B{"j là tổ tiên của i?"}
    B -- "Có" --> X2["sub[i], sub[j] ⊕ sub[i], total ⊕ sub[j]"]
    B -- "Không" --> X3["sub[i], sub[j], total ⊕ sub[i] ⊕ sub[j]"]
    X1 --> S(["điểm = max − min, cập nhật kết quả"])
    X2 --> S
    X3 --> S
```

### Các bước giải

1. Dựng danh sách kề; DFS lặp từ đỉnh 0, ghi `tin`, `tout`, và khi một đỉnh kết thúc thì XOR `sub` của nó vào cha.
2. `total = sub[0]`.
3. Với mọi cặp `1 ≤ i < j < n`: xác định hình dạng bằng `tin/tout`, tính ba XOR, cập nhật `max − min` nhỏ nhất.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n²): O(n) cho DFS, O(1) cho mỗi cặp đỉnh.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Trên cây có gốc, "xóa một cạnh" ⇔ "tách một cây con": biến chọn cạnh thành chọn đỉnh.
- Giá trị gộp được bằng phép có nghịch đảo (tổng, XOR) cho phép tính phần "cây con trừ cây con" trong O(1).
- `tin/tout` của DFS là công cụ chuẩn để hỏi "u có nằm trong cây con của v không".
- Đệ quy sâu trên cây dạng đường có thể tràn ngăn xếp: chuyển sang DFS lặp khi cần.

### Bài nâng cao gợi ý

- [834. Sum of Distances in Tree](#p0834): tính đại lượng cây con rồi "đảo gốc" cho mọi đỉnh.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): DFS hậu tự gộp thông tin từ các con.
- [1617. Count Subtrees With Max Distance Between Cities](#p1617): duyệt tập đỉnh trên cây kết hợp tính khoảng cách.
- [2003. Smallest Missing Genetic Value in Each Subtree](13-cay-nhi-phan.md#p2003): câu hỏi về từng cây con, cần quan hệ tổ tiên.

### Bài liên quan (cùng tag)

- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](#p2846) (Array, Bit Manipulation, Depth-First Search, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](#p2920) (Array, Bit Manipulation, Depth-First Search, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](13-cay-nhi-phan.md#p3553) (Array, Bit Manipulation, Depth-First Search, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Tree)
- [3575. Maximum Good Subtree Score](13-cay-nhi-phan.md#p3575) (Array, Bit Manipulation, Depth-First Search, Tree)
- [3585. Find Weighted Median Node in Tree](13-cay-nhi-phan.md#p3585) (Array, Bit Manipulation, Depth-First Search, Tree)

---

## <a id="p2359"></a>2359. Find Closest Node to Given Two Nodes

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/2359-find-closest-node-to-given-two-nodes/)

### Bài toán hỏi gì

Cho một đồ thị có hướng `n` đỉnh, mỗi đỉnh có **tối đa một** cạnh đi ra (`edges[i] = -1` nghĩa là không có). Cho hai đỉnh xuất phát. Tìm đỉnh đi tới được từ cả hai sao cho quãng đường **dài hơn** trong hai quãng đường là ngắn nhất; nếu hòa thì lấy chỉ số nhỏ nhất, nếu không có thì trả về -1.

### Cách nghĩ

- **Cách tổng quát:** chạy BFS từ mỗi đỉnh xuất phát để có khoảng cách tới mọi đỉnh, rồi chọn đỉnh tối ưu. Cách này đúng cho mọi đồ thị.
- **Tận dụng cấu trúc:** mỗi đỉnh chỉ có một cạnh ra, nên từ một đỉnh chỉ có **đúng một con đường** đi tiếp. Tập đỉnh tới được là một đường thẳng, kết thúc ở đỉnh cụt hoặc rơi vào một chu trình. Không cần hàng đợi: chỉ cần "đi theo mũi tên" và đếm bước.
- Khoảng cách lần đầu chạm tới một đỉnh trên con đường duy nhất ấy cũng là **khoảng cách ngắn nhất**. Gặp lại một đỉnh đã thăm nghĩa là đã vào chu trình, dừng ngay, nếu không sẽ lặp vô hạn.
- **Tiêu chí chọn:** tối thiểu hóa `max(d1[i], d2[i])`, vì hai người cùng đi về điểm hẹn, người đến muộn hơn quyết định thời gian. Duyệt `i` tăng dần và chỉ cập nhật khi **nhỏ hơn ngặt** thì luật hòa (chỉ số nhỏ nhất) tự được đảm bảo.

### Kiến thức cần có trước

- Đồ thị hàm (functional graph): mỗi đỉnh tối đa một cạnh ra, giống danh sách liên kết, như [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141).
- Mảng đánh dấu đã thăm để tránh lặp vô hạn trên chu trình.
- Khái niệm khoảng cách trên đồ thị không trọng số (BFS).

### Ý tưởng và sơ đồ

Ví dụ `edges = [2, 2, 3, -1]`, `node1 = 0`, `node2 = 1`:

```mermaid
flowchart LR
    N0(["0: d1 = 0"]) --> N2["2: d1 = 1, d2 = 1<br/>max = 1"]
    N1(["1: d2 = 0"]) --> N2
    N2 --> N3["3: d1 = 2, d2 = 2<br/>max = 2"]
```

Đỉnh 2 có `max = 1` nhỏ nhất nên là đáp án. Khi đường đi có chu trình, ví dụ `edges = [1, 2, 0]` từ đỉnh 0, việc đi theo mũi tên dừng khi quay lại đỉnh đã thăm:

```mermaid
flowchart TD
    S["u = start, d = 0"] --> Q{"u khác -1 và<br/>u chưa thăm?"}
    Q -- "Có" --> M["dist[u] = d<br/>d = d + 1, u = edges[u]"]
    M --> Q
    Q -- "Không" --> R(["Xong: có khoảng cách tới<br/>mọi đỉnh trên đường đi"])
```

Sau khi có `d1` và `d2`, duyệt `i` từ 0 tới `n − 1`, chỉ xét đỉnh mà cả hai đều tới được.

### Các bước giải

1. Hàm `distances(start)`: mảng toàn -1; đi từ `start` theo cạnh, ghi khoảng cách tăng dần, dừng khi gặp -1 hoặc đỉnh đã ghi.
2. Tính `d1 = distances(node1)`, `d2 = distances(node2)`.
3. Với `i` tăng dần, nếu `d1[i]` và `d2[i]` đều khác -1 và `max(d1[i], d2[i])` nhỏ hơn giá trị tốt nhất, cập nhật đáp án là `i`.
4. Trả về đáp án (mặc định -1).

### Độ phức tạp

- **Thời gian:** O(n): mỗi lần đi thăm mỗi đỉnh tối đa một lần, cộng một lượt duyệt cuối.
- **Bộ nhớ:** O(n) cho hai mảng khoảng cách.

### Sau bài này bạn nên biết

- Đồ thị mà mỗi đỉnh có **một cạnh ra** là đồ thị hàm: đi từ một đỉnh luôn là một đường thẳng rồi (có thể) vào chu trình. Không cần BFS/DFS đầy đủ.
- Luôn có điều kiện dừng khi gặp đỉnh đã thăm, nếu không sẽ lặp mãi trong chu trình.
- "Hai người gặp nhau sớm nhất" là tối thiểu hóa **giá trị lớn hơn**, không phải tổng.
- Luật hòa "chỉ số nhỏ nhất" xử lý gọn bằng duyệt tăng dần với so sánh ngặt.

### Bài nâng cao gợi ý

- [2360. Longest Cycle in a Graph](#p2360): cùng loại đồ thị, giờ đo độ dài chu trình dài nhất.
- [2127. Maximum Employees to Be Invited to a Meeting](#p2127): đồ thị hàm nâng cao, kết hợp chu trình và chuỗi dài nhất đổ vào chu trình.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu chu trình trên danh sách liên kết, chính là đồ thị hàm một đường đi.
- [1971. Find if Path Exists in Graph](#p1971): bài tìm đường tổng quát, để so sánh với cấu trúc đặc biệt ở đây.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Depth-First Search, Graph Theory)

---

## <a id="p2360"></a>2360. Longest Cycle in a Graph

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-cycle-in-a-graph/) · [Lời giải 4 ngôn ngữ](../../hard/2360-longest-cycle-in-a-graph/)

### Bài toán hỏi gì

Cho một đồ thị có hướng `n` đỉnh, mỗi đỉnh có **tối đa một** cạnh đi ra. Trả về số đỉnh trên chu trình dài nhất, hoặc -1 nếu đồ thị không có chu trình.

### Cách nghĩ

- **Cách tổng quát:** tìm các thành phần liên thông mạnh (Tarjan, Kosaraju) rồi lấy thành phần lớn nhất có chu trình. Đúng, nhưng nặng nề so với cấu trúc rất đơn giản của đồ thị này.
- **Tận dụng "một cạnh ra":** từ một đỉnh chỉ có một đường đi duy nhất. Đi theo mũi tên, đường đi hoặc dừng ở đỉnh cụt, hoặc **đâm vào một đỉnh đã thăm**. Mỗi thành phần có tối đa một chu trình, các nhánh khác chỉ là "đuôi" đổ vào chu trình.
- **Câu hỏi then chốt:** khi đâm vào đỉnh đã thăm `u`, làm sao biết vừa khép một chu trình *mới*, hay chỉ nhập vào phần đã khám phá từ lượt trước? Và nếu là chu trình mới, dài bao nhiêu?
- **Dấu thời gian toàn cục:** gán cho mỗi đỉnh một số thứ tự thăm tăng dần `time`, và nhớ `first` là thời điểm bắt đầu lượt đi hiện tại.
  - Nếu `stamp[u] ≥ first`: `u` được thăm *trong chính lượt này*, tức đường đi vừa vòng lại, có chu trình mới với độ dài `time − stamp[u]`.
  - Nếu `stamp[u] < first`: `u` thuộc lượt cũ, chu trình (nếu có) đã được đo rồi.
- Mỗi đỉnh chỉ được gán dấu một lần, nên toàn bộ thuật toán O(n), không cần đệ quy và không đếm trùng chu trình.
- **Cách khác:** dùng thuật toán Kahn (topo sort) xóa dần các đỉnh có bậc vào 0; phần còn lại chỉ gồm các chu trình, đi vòng từng cái để đo.

### Kiến thức cần có trước

- Đồ thị hàm và việc đi theo con trỏ `next`, như [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) và [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142).
- Ý tưởng đánh dấu thời gian thăm trong DFS.
- [2359. Find Closest Node to Given Two Nodes](#p2359): cách đi theo đường đi duy nhất trên cùng loại đồ thị.

### Ý tưởng và sơ đồ

Ví dụ `edges = [3, 3, 4, 2, 3]`: chu trình 2 → 4 → 3 → 2, và đỉnh 0, 1 là đuôi đổ vào.

```mermaid
flowchart LR
    N0["0"] --> N3["3"]
    N1["1"] --> N3
    N3 --> N2["2"]
    N2 --> N4["4"]
    N4 --> N3
```

Lượt đi từ đỉnh 0 (`first = 1`): gán `0:1, 3:2, 2:3, 4:4`, rồi đâm vào 3 có `stamp = 2 ≥ 1`, nên độ dài chu trình `= 5 − 2 = 3`. Lượt từ đỉnh 1 (`first = 5`): gán `1:5`, đâm vào 3 có `stamp = 2 < 5`, là phần cũ nên bỏ qua.

```mermaid
flowchart TD
    S["Đỉnh start chưa thăm<br/>first = time"] --> W{"u khác -1 và<br/>stamp[u] = 0?"}
    W -- "Có" --> M["stamp[u] = time, time++<br/>u = edges[u]"]
    M --> W
    W -- "Không" --> C{"u khác -1 và<br/>stamp[u] ≥ first?"}
    C -- "Có" --> L["Chu trình mới:<br/>best = max(best, time − stamp[u])"]
    C -- "Không" --> K["Đỉnh cụt hoặc phần cũ: bỏ qua"]
```

### Các bước giải

1. Khởi tạo `stamp` toàn 0, `time = 1`, `best = -1`.
2. Với mỗi đỉnh `start` chưa thăm: đặt `first = time`, đi theo cạnh và gán `stamp[u] = time++` cho tới khi gặp -1 hoặc đỉnh đã có dấu.
3. Nếu dừng ở đỉnh `u ≠ -1` với `stamp[u] ≥ first`, cập nhật `best = max(best, time − stamp[u])`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh được gán dấu đúng một lần, mỗi cạnh đi qua tối đa một lần.
- **Bộ nhớ:** O(n) cho mảng dấu thời gian.

### Sau bài này bạn nên biết

- Trong đồ thị hàm, mỗi thành phần có **tối đa một chu trình**; đường đi từ bất kỳ đỉnh nào là "đuôi + chu trình".
- **Dấu thời gian toàn cục + mốc bắt đầu lượt** phân biệt được "vòng lại trong lượt này" với "nhập vào phần cũ" mà không cần mảng trạng thái ba màu.
- Độ dài chu trình bằng hiệu hai dấu thời gian, không cần đi vòng lại để đếm.
- Tránh đệ quy sâu (n tới 10⁵) bằng cách đi lặp theo con trỏ.

### Bài nâng cao gợi ý

- [2127. Maximum Employees to Be Invited to a Meeting](#p2127): đồ thị hàm, cần cả chu trình dài nhất lẫn chuỗi đuôi dài nhất vào chu trình độ dài 2.
- [802. Find Eventual Safe States](#p0802): phân biệt đỉnh nằm trên/dẫn vào chu trình với đỉnh an toàn.
- [207. Course Schedule](#p0207): phát hiện chu trình trên đồ thị có hướng tổng quát bằng topo sort.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm vào chu trình bằng hai con trỏ nhanh chậm.

### Bài liên quan (cùng tag)

- [802. Find Eventual Safe States](#p0802) (Breadth-First Search, Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [2127. Maximum Employees to Be Invited to a Meeting](#p2127) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [2876. Count Visited Nodes in a Directed Graph](#p2876) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p2368"></a>2368. Reachable Nodes With Restrictions

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/reachable-nodes-with-restrictions/) · [Lời giải 4 ngôn ngữ](../../medium/2368-reachable-nodes-with-restrictions/)

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh và một danh sách đỉnh bị cấm (không bao giờ có đỉnh 0). Đếm số đỉnh có thể đi tới từ đỉnh 0 mà không bước qua đỉnh bị cấm nào, tính cả đỉnh 0.

### Cách nghĩ

- **Nhận dạng:** đây là bài **tìm các đỉnh liên thông** từ một đỉnh nguồn, chỉ khác là một số đỉnh bị "xóa" khỏi đồ thị. Không cần gì cao siêu: BFS hoặc DFS từ đỉnh 0.
- **Câu hỏi thiết kế:** làm sao để duyệt không bao giờ đi vào đỉnh cấm? Cách gọn nhất là **đánh dấu đỉnh cấm như đã thăm** ngay từ đầu. Khi đó thuật toán duyệt chuẩn tự né chúng, không cần thêm câu `if` riêng.
- Vì là cây nên không có chu trình, nhưng đồ thị vô hướng nên vẫn cần mảng "đã thăm" để không quay lại đỉnh cha.
- **Chọn BFS với hàng đợi:** cây có thể là một đường thẳng dài 10⁵ đỉnh; DFS đệ quy dễ tràn ngăn xếp trong Python, C# hoặc JS. Hàng đợi tường minh an toàn hơn.
- **Cách khác:** hợp nhất (Union-Find) mọi cạnh có hai đầu đều được phép, rồi lấy kích thước thành phần chứa đỉnh 0.

### Kiến thức cần có trước

- Danh sách kề để biểu diễn đồ thị.
- BFS/DFS trên đồ thị, như trong [200. Number of Islands](#p0200).

### Ý tưởng và sơ đồ

Ví dụ: cạnh `0-1, 1-2, 1-3, 0-4, 0-5, 5-6`, cấm `{4, 5}`:

```mermaid
flowchart TD
    N0["0 (bắt đầu)"] --- N1["1"]
    N0 --- N4["4 (cấm)"]
    N0 --- N5["5 (cấm)"]
    N1 --- N2["2"]
    N1 --- N3["3"]
    N5 --- N6["6 (bị chặn phía sau 5)"]
```

BFS chỉ lan qua `0 → 1 → 2, 3`, được 4 đỉnh. Đỉnh 6 không bị cấm nhưng vẫn không tới được vì đường duy nhất đi qua 5.

Vòng lặp BFS:

```mermaid
flowchart TD
    I["blocked = đỉnh cấm + đỉnh 0<br/>queue = [0]"] --> Q{"queue rỗng?"}
    Q -- "Có" --> R(["Trả về count"])
    Q -- "Không" --> P["u = lấy đầu queue<br/>count += 1"]
    P --> V["Với mỗi láng giềng v chưa blocked:<br/>blocked[v] = true, đẩy v vào queue"]
    V --> Q
```

### Các bước giải

1. Dựng danh sách kề từ các cạnh.
2. Tạo mảng `blocked`, đặt `true` cho mọi đỉnh cấm và cho đỉnh 0.
3. BFS từ 0: lấy đỉnh ra, đếm, đẩy các láng giềng chưa bị chặn và chặn chúng ngay khi đẩy.
4. Trả về số đỉnh đã đếm.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh và mỗi cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách kề, mảng đánh dấu và hàng đợi.

### Sau bài này bạn nên biết

- Mẹo **đánh dấu trước**: coi chướng ngại như "đã thăm" để tái sử dụng nguyên thuật toán duyệt.
- Đánh dấu khi **đẩy vào** hàng đợi, không phải khi lấy ra, để một đỉnh không bị đẩy nhiều lần.
- Ưu tiên duyệt lặp với hàng đợi/ngăn xếp tường minh khi đồ thị có thể sâu tới 10⁵.
- Dùng mảng boolean thay cho set khi đỉnh được đánh số `0..n−1`: nhanh và gọn hơn.

### Bài nâng cao gợi ý

- [1971. Find if Path Exists in Graph](#p1971): bài liên thông cơ bản nhất, giải bằng BFS, DFS hoặc Union-Find.
- [547. Number of Provinces](#p0547): đếm số thành phần liên thông thay vì kích thước một thành phần.
- [1466. Reorder Routes to Make All Paths Lead to the City Zero](#p1466): duyệt cây từ đỉnh 0 nhưng có thêm thông tin hướng cạnh.

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [3493. Properties Graph](#p3493) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p2374"></a>2374. Node With Highest Edge Score

**Độ khó:** Trung bình · **Tag:** Hash Table, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/node-with-highest-edge-score/) · [Lời giải 4 ngôn ngữ](../../medium/2374-node-with-highest-edge-score/)

### Bài toán hỏi gì

Trong một đồ thị có hướng, mỗi đỉnh `i` có đúng một cạnh đi ra, tới `edges[i]`. Điểm của một đỉnh là tổng nhãn của các đỉnh trỏ tới nó. Tìm đỉnh có điểm cao nhất; nếu hòa, chọn nhãn nhỏ nhất.

### Cách nghĩ

- **Đừng để chữ "đồ thị" đánh lừa:** không cần BFS, DFS hay tìm chu trình. Điểm của một đỉnh chỉ phụ thuộc các cạnh **đi vào** nó, và mỗi cạnh `i → edges[i]` đóng góp đúng `i` cho đích của nó.
- **Ngây thơ:** với mỗi đỉnh `v`, duyệt toàn bộ `edges` để cộng các `i` trỏ tới `v`: O(n²). Chậm khi `n` tới 10⁵.
- **Đảo góc nhìn:** thay vì mỗi đỉnh đi "thu" điểm, để mỗi cạnh tự "gửi" điểm cho đích. Một lượt duyệt là đủ: `score[edges[i]] += i`. Đây là mẫu **đếm/cộng dồn theo khóa**, giống đếm tần suất.
- **Bẫy thứ nhất, tràn số:** nếu gần hết các đỉnh cùng trỏ vào một đỉnh, điểm là tổng `0 + 1 + ... + (n − 1)` ≈ 5 · 10⁹, vượt `int` 32 bit. Trong C# phải dùng `long`.
- **Bẫy thứ hai, hòa điểm:** duyệt từ nhãn nhỏ tới lớn và chỉ thay khi điểm **lớn hơn hẳn**, thế là nhãn nhỏ được giữ lại khi hòa.

### Kiến thức cần có trước

- Mảng đếm / cộng dồn theo chỉ số.
- Bậc vào (in-degree) của đồ thị có hướng, như trong [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997).

### Ý tưởng và sơ đồ

Ví dụ `edges = [2, 0, 0, 2]`:

```mermaid
flowchart LR
    N1["1"] -- "gửi 1" --> N0["0<br/>điểm 1 + 2 = 3"]
    N2["2<br/>điểm 0 + 3 = 3"] -- "gửi 2" --> N0
    N0 -- "gửi 0" --> N2
    N3["3"] -- "gửi 3" --> N2
```

Đỉnh 0 và đỉnh 2 cùng 3 điểm, chọn nhãn nhỏ hơn là 0. Mỗi cạnh mang theo nhãn của đỉnh nguồn tới đỉnh đích.

Chọn đỉnh tốt nhất:

```mermaid
flowchart TD
    I["best = 0"] --> L["Xét v = 1, 2, ..., n − 1"]
    L --> Q{"score[v] > score[best]?"}
    Q -- "Có" --> U["best = v"]
    Q -- "Không (kể cả bằng)" --> K["Giữ best"]
    U --> L
    K --> L
```

### Các bước giải

1. Tạo mảng `score` gồm `n` số 0 (kiểu 64 bit).
2. Với mỗi `i`, cộng `i` vào `score[edges[i]]`.
3. `best = 0`; duyệt `v` từ 1 tới `n − 1`, nếu `score[v] > score[best]` thì `best = v`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng điểm.

### Sau bài này bạn nên biết

- Mẫu "**cạnh gửi điểm cho đích**": tính đại lượng theo cạnh vào bằng một lượt duyệt cạnh, không cần duyệt đồ thị.
- Luôn ước lượng giá trị lớn nhất của tổng: tổng chỉ số tới 10⁵ đã vượt 32 bit.
- Quy tắc hòa "nhỏ nhất" xử lý gọn bằng duyệt tăng dần và so sánh **nghiêm ngặt**.

### Bài nâng cao gợi ý

- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): dùng bậc vào và bậc ra để tìm một đỉnh đặc biệt.
- [1791. Find Center of Star Graph](01-mang-va-bang-bam.md#p1791): đếm bậc của đỉnh, có thể chỉ cần nhìn hai cạnh.
- [2360. Longest Cycle in a Graph](#p2360): cùng dạng đồ thị mỗi đỉnh một cạnh ra, nhưng lần này phải tìm chu trình.
- [2359. Find Closest Node to Given Two Nodes](#p2359): đi theo cạnh ra duy nhất từ hai đỉnh và so khoảng cách.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Graph Theory, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Graph Theory, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Graph Theory, Hash Table)
- [947. Most Stones Removed with Same Row or Column](#p0947) (Graph Theory, Hash Table)
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997) (Graph Theory, Hash Table)
- [1311. Get Watched Videos by Your Friends](#p1311) (Graph Theory, Hash Table)

---

## <a id="p2392"></a>2392. Build a Matrix With Conditions

**Độ khó:** Khó · **Tag:** Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/build-a-matrix-with-conditions/) · [Lời giải 4 ngôn ngữ](../../hard/2392-build-a-matrix-with-conditions/)

### Bài toán hỏi gì

Cần xếp các số từ `1` đến `k` vào một lưới `k x k` (mỗi số đúng một lần, ô còn lại là 0) sao cho thỏa hai danh sách ràng buộc: một danh sách nói số nào phải nằm ở **hàng cao hơn** số nào, danh sách kia nói số nào phải nằm ở **cột bên trái** số nào. Trả về một lưới hợp lệ bất kỳ, hoặc `[]` nếu không có.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k` số vào `k²` ô rồi kiểm tra ràng buộc. Số cách đặt là cỡ `(k²)!/(k² - k)!`, vô vọng ngay cả với `k = 10`.
- **Quan sát đầu tiên: hai chiều độc lập.** Ràng buộc hàng chỉ nói về *chỉ số hàng*, ràng buộc cột chỉ nói về *chỉ số cột*. Không có ràng buộc nào trộn hai chiều. Vậy bài toán 2D tách thành **hai bài toán 1D**: tìm một thứ tự hàng cho `1..k`, và một thứ tự cột cho `1..k`.
- **Quan sát thứ hai: "a phải đứng trước b" chính là cạnh có hướng.** Một danh sách các cặp `[a, b]` là một đồ thị có hướng trên `1..k`, và một thứ tự trong đó mọi cạnh đi từ trước ra sau chính là **sắp xếp tô-pô**. Thứ tự đó tồn tại khi và chỉ khi đồ thị **không có chu trình**. Nếu `1` trên `2`, `2` trên `3`, `3` trên `1` thì vô nghiệm, không cần thử thêm.
- **Quan sát thứ ba: dư chỗ.** Có `k` hàng cho `k` số, nên ta có thể cho mỗi số **một hàng riêng** (vị trí của nó trong thứ tự tô-pô) và **một cột riêng**. Hai số khác nhau không bao giờ trùng ô, và mọi ràng buộc "nghiêm ngặt" (cao hơn hẳn, trái hẳn) đều tự động đúng vì vị trí trong thứ tự là khác nhau.
- Kết luận: chạy **thuật toán Kahn** hai lần, mỗi lần O(k + số ràng buộc), rồi đặt số `v` vào ô `[hàng(v), cột(v)]`.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào (in-degree), danh sách kề.
- Sắp xếp tô-pô bằng thuật toán Kahn (hàng đợi các đỉnh bậc vào 0) và cách nó phát hiện chu trình: nếu lấy ra ít hơn `k` đỉnh thì có chu trình.
- Bài nền: [207. Course Schedule](#p0207) (chỉ hỏi có chu trình không) và [210. Course Schedule II](#p0210) (trả về thứ tự).

### Ý tưởng và sơ đồ

Quy trình tổng thể: hai lần sắp xếp tô-pô độc lập, rồi ghép lại.

```mermaid
flowchart TD
    IN["k, rowConditions, colConditions"] --> R["Kahn trên đồ thị hàng<br/>→ hàng(v) cho mỗi v"]
    IN --> C["Kahn trên đồ thị cột<br/>→ cột(v) cho mỗi v"]
    R --> Q{"Cả hai đều xếp<br/>đủ k số?"}
    C --> Q
    Q -- "Không: có chu trình" --> E(["Trả về []"])
    Q -- "Có" --> M["Lưới k x k toàn 0<br/>đặt v tại [hàng(v), cột(v)]"]
    M --> OK(["Trả về lưới"])
```

Ví dụ `k = 3`, ràng buộc hàng `[1,2], [3,2]` (1 và 3 nằm trên 2), ràng buộc cột `[2,1], [3,2]` (3 trái 2, 2 trái 1):

```mermaid
flowchart LR
    subgraph H["Đồ thị hàng"]
        h1["1"] --> h2["2"]
        h3["3"] --> h2
    end
    subgraph K["Đồ thị cột"]
        k3["3"] --> k2["2"] --> k1["1"]
    end
    H --> TH["Thứ tự hàng: 1, 3, 2<br/>hàng(1)=0, hàng(3)=1, hàng(2)=2"]
    K --> TC["Thứ tự cột: 3, 2, 1<br/>cột(3)=0, cột(2)=1, cột(1)=2"]
    TH --> G["Lưới:<br/>[0,0,1]<br/>[3,0,0]<br/>[0,2,0]"]
    TC --> G
```

Kiểm tra: `1` ở hàng 0, `3` ở hàng 1, cả hai đều trên `2` ở hàng 2. Theo cột, `3` (cột 0) trái `2` (cột 1), `2` trái `1` (cột 2). Đúng hết. Lưu ý đáp án không duy nhất: thứ tự hàng `3, 1, 2` cũng hợp lệ, nên bộ test của repo kiểm tra bằng tính chất chứ không so với một lưới cố định.

### Các bước giải

1. Viết hàm `topo(conditions)`: dựng danh sách kề và mảng bậc vào trên `1..k`; cho mọi đỉnh bậc vào 0 vào hàng đợi.
2. Lần lượt lấy đỉnh ra khỏi hàng đợi, ghi `pos[v]` = số thứ tự lấy ra; giảm bậc vào các đỉnh kề, đỉnh nào về 0 thì cho vào hàng đợi.
3. Nếu lấy ra đủ `k` đỉnh thì trả về `pos`, ngược lại trả về "không có" (có chu trình).
4. Gọi `topo` cho ràng buộc hàng và ràng buộc cột; nếu một trong hai thất bại thì trả về `[]`.
5. Tạo lưới `k x k` toàn 0, đặt `v` vào `[row[v]][col[v]]` với mọi `v`.

### Độ phức tạp

- **Thời gian:** O(k² + n + m): hai lần Kahn tốn O(k + n) và O(k + m), cộng O(k²) để tạo lưới.
- **Bộ nhớ:** O(k² + n + m) cho lưới và hai đồ thị.

### Sau bài này bạn nên biết

- **Tách chiều:** khi ràng buộc trên từng tọa độ không ảnh hưởng nhau, hãy giải từng chiều riêng rồi ghép lại. Bài 2D "khó" trở thành hai bài 1D quen thuộc.
- **"Trước/sau" = cạnh có hướng, "xếp được hay không" = có chu trình hay không.** Đây là tín hiệu nhận diện sắp xếp tô-pô.
- Kahn vừa cho thứ tự vừa phát hiện chu trình trong cùng một lượt; không cần DFS tô màu riêng.
- Ràng buộc có thể **lặp lại** (cùng một cặp xuất hiện hai lần): Kahn vẫn đúng vì bậc vào được tăng và giảm đúng số lần như nhau.
- Đừng quên các số không xuất hiện trong ràng buộc nào: chúng có bậc vào 0 và phải được đưa vào hàng đợi từ đầu.

### Bài nâng cao gợi ý

- [210. Course Schedule II](#p0210): bài gốc về trả ra một thứ tự tô-pô hoặc báo vô nghiệm.
- [1203. Sort Items by Groups Respecting Dependencies](#p1203): sắp xếp tô-pô hai tầng (giữa các nhóm và trong mỗi nhóm), khó hơn một bậc.
- [2115. Find All Possible Recipes from Given Supplies](#p2115): Kahn trên đồ thị nguyên liệu, đỉnh có thể không bao giờ "mở khóa" được.
- [1857. Largest Color Value in a Directed Graph](#p1857): kết hợp Kahn với quy hoạch động trên DAG và phát hiện chu trình.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Directed Acyclic Graph, Graph Theory, Matrix, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Directed Acyclic Graph, Graph Theory, Matrix, Topological Sort)
- [851. Loud and Rich](#p0851) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Matrix, Topological Sort)
- [1728. Cat and Mouse II](#p1728) (Array, Graph Theory, Matrix, Topological Sort)
- [2050. Parallel Courses III](#p2050) (Array, Directed Acyclic Graph, Graph Theory, Topological Sort)

---

## <a id="p2421"></a>2421. Number of Good Paths

**Độ khó:** Khó · **Tag:** Array, Hash Table, Tree, Union-Find, Graph Theory, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-good-paths/) · [Lời giải 4 ngôn ngữ](../../hard/2421-number-of-good-paths/)

### Bài toán hỏi gì

Mỗi nút của một cây mang một giá trị. Một đường đi là tốt nếu hai đầu có giá trị bằng nhau và không nút nào trên đường có giá trị lớn hơn hai đầu. Đếm số đường đi tốt (đường đi và chiều ngược của nó tính là một; mỗi nút đơn lẻ cũng là một đường tốt).

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp nút cùng giá trị, đi đường giữa chúng và kiểm tra giá trị lớn nhất: O(n²) cặp, mỗi cặp O(n). Không khả thi với n tới 3 · 10^4.
- **Đổi góc nhìn:** cố định một giá trị `v`. Hai nút giá trị `v` tạo đường tốt khi đường nối chúng **chỉ dùng nút có giá trị ≤ v**. Trên cây, giữa hai nút có đúng một đường, nên điều kiện này tương đương: hai nút **cùng một thành phần liên thông** của rừng gồm các nút có giá trị ≤ v.
- **Câu hỏi then chốt:** làm sao có thành phần liên thông của "rừng các nút ≤ v" cho **mọi** `v` mà không dựng lại từ đầu? Khi `v` tăng, rừng chỉ **thêm** nút và cạnh, không bao giờ bớt. Cấu trúc hợp nhất dần như vậy chính là **Union-Find (DSU)**.
- Vậy bật các nút theo **thứ tự giá trị tăng dần**. Đến lượt giá trị `v`, trước hết nối mỗi nút giá trị `v` với các láng giềng đã bật (giá trị ≤ v). Sau đó nhóm các nút giá trị `v` theo gốc DSU: thành phần chứa `c` nút như vậy cho `c · (c - 1) / 2` cặp.
- **Thứ tự quan trọng:** phải nối **hết** các nút cùng giá trị `v` rồi mới đếm. Hai nút giá trị `v` có thể chỉ liên thông qua một nút giá trị `v` khác.
- Đây là mẫu **"xử lý offline theo ngưỡng tăng dần + DSU"**.

### Kiến thức cần có trước

- Union-Find với nén đường đi ([684. Redundant Connection](#p0684), [547. Number of Provinces](#p0547)).
- Tính chất cây: giữa hai nút có đúng một đường đi.
- Sắp xếp và gom nhóm theo giá trị; tổ hợp `C(c, 2)`.

### Ý tưởng và sơ đồ

Cây với giá trị `[1, 3, 2, 1, 3]`, cạnh `0-1, 0-2, 2-3, 2-4`:

```mermaid
flowchart TD
    N0["nút 0<br/>giá trị 1"] --- N1["nút 1<br/>giá trị 3"]
    N0 --- N2["nút 2<br/>giá trị 2"]
    N2 --- N3["nút 3<br/>giá trị 1"]
    N2 --- N4["nút 4<br/>giá trị 3"]
```

Bật nút theo giá trị tăng dần:

```mermaid
flowchart LR
    V1["v = 1: bật 0, 3<br/>không cạnh nào hợp lệ<br/>0 và 3 khác thành phần: +0"] --> V2["v = 2: bật 2<br/>nối 2-0, 2-3<br/>một nút giá trị 2: +0"]
    V2 --> V3["v = 3: bật 1, 4<br/>nối 1-0, 4-2<br/>1 và 4 cùng thành phần: +1"]
    V3 --> R(["Tổng = 5 nút đơn + 1 = 6"])
```

Ở `v = 1`, hai nút 0 và 3 không thành cặp vì đường nối chúng đi qua nút 2 (giá trị 2 > 1), và nút 2 chưa được bật.

### Các bước giải

1. Dựng danh sách kề và DSU cho `n` nút.
2. Sắp các nút theo giá trị; gán `answer = n` (các đường một nút).
3. Với mỗi nhóm nút có cùng giá trị `v`:
   - với mỗi nút `u` trong nhóm và láng giềng `w` có `vals[w] ≤ v`, hợp nhất `u` và `w`;
   - đếm số nút của nhóm theo từng gốc DSU, cộng `c · (c - 1) / 2` cho mỗi số đếm `c`.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, cộng gần tuyến tính cho các thao tác DSU trên `n - 1` cạnh.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Điều kiện kiểu "mọi phần tử trên đường ≤ ngưỡng" gợi ý **xử lý theo ngưỡng tăng dần**: thêm dần phần tử và dùng DSU để theo dõi liên thông.
- DSU chỉ hỗ trợ **hợp**, không hỗ trợ **tách**; vì vậy hãy sắp thứ tự sao cho cấu trúc chỉ lớn lên.
- Đếm cặp trong một nhóm bằng `C(c, 2)` thay vì liệt kê.
- Khi nhiều phần tử có cùng khóa, hãy xử lý cả nhóm trước khi tính kết quả.

### Bài nâng cao gợi ý

- [1697. Checking Existence of Edge Length Limited Paths](#p1697): truy vấn offline sắp theo ngưỡng, thêm cạnh dần vào DSU.
- [2382. Maximum Segment Sum After Removals](18-mang-cong-don-va-cay-fenwick.md#p2382): đảo ngược thao tác xóa thành thao tác thêm để dùng DSU.
- [1632. Rank Transform of a Matrix](#p1632): xử lý theo giá trị tăng dần, gom nhóm phần tử bằng nhau bằng DSU.
- [2092. Find All People With Secret](#p2092): DSU theo thời gian, xử lý cả nhóm cùng thời điểm rồi mới chốt.

### Bài liên quan (cùng tag)

- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Graph Theory, Hash Table, Tree, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Hash Table, Sorting, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Graph Theory, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Graph Theory, Hash Table, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (Array, Hash Table, Sorting, Union-Find)
- [1311. Get Watched Videos by Your Friends](#p1311) (Array, Graph Theory, Hash Table, Sorting)

---

## <a id="p2440"></a>2440. Create Components With Same Value

**Độ khó:** Khó · **Tag:** Array, Math, Tree, Depth-First Search, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/create-components-with-same-value/) · [Lời giải 4 ngôn ngữ](../../hard/2440-create-components-with-same-value/)

### Bài toán hỏi gì

Mỗi đỉnh của một cây mang một giá trị dương. Hãy xóa một số cạnh sao cho mọi thành phần liên thông còn lại có **cùng tổng giá trị**, và trả về số cạnh xóa được nhiều nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập cạnh để xóa: 2ⁿ⁻¹ khả năng, vô vọng với n tới 2·10⁴.
- **Đổi góc nhìn:** thay vì chọn cạnh, hãy chọn **số thành phần `k`**. Nếu chia được thành `k` phần bằng nhau thì mỗi phần có tổng `total / k`, nên `k` phải là **ước của `total`**. Xóa `k − 1` cạnh tạo ra đúng `k` phần, nên muốn xóa nhiều cạnh nhất thì thử `k` từ lớn xuống nhỏ.
- Vì mọi giá trị ≥ 1 nên `k ≤ n`. Số ước của `total` (tối đa 10⁶) nhỏ hơn `n` nhiều, nên chỉ vài chục giá trị `k` cần kiểm tra thật sự.
- **Kiểm tra một mục tiêu `t`:** duyệt cây từ lá lên (hậu thứ tự), giữ "phần dư" của mỗi cây con, tức là tổng còn dính vào nó sau khi đã cắt các thành phần hoàn chỉnh bên dưới.
  - Phần dư **bằng `t`**: cắt cạnh nối lên cha, truyền 0 lên.
  - Phần dư **lớn hơn `t`**: thất bại ngay, vì giá trị dương nên phần dư chỉ có thể lớn thêm khi đi lên.
  - Còn lại: cộng phần dư vào cha.
  - Thành công khi gốc kết thúc với phần dư 0.
- Tham lam này đúng vì cắt ngay khi đủ `t` là lựa chọn duy nhất: không cắt thì phần dư sẽ vượt `t` (các đỉnh phía trên đều dương).

### Kiến thức cần có trước

- Duyệt cây / đồ thị, danh sách kề, quan hệ cha con.
- Hậu thứ tự: xử lý con trước cha, như trong [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Ước số và phép chia hết.

### Ý tưởng và sơ đồ

Cây mẫu: `nums = [6, 2, 2, 2, 6]`, cạnh `0-1, 1-2, 1-3, 3-4`, `total = 18`. Thử `k = 3`, `t = 6`:

```mermaid
flowchart TD
    N0["Đỉnh 0: giá trị 6<br/>dư 6 = t → xong, còn 0"] --- N1["Đỉnh 1: giá trị 2<br/>dư 2 + 2 + 2 = 6 = t → cắt 0-1"]
    N1 --- N2["Đỉnh 2: giá trị 2<br/>dư 2 → gửi lên"]
    N1 --- N3["Đỉnh 3: giá trị 2<br/>dư 2 → gửi lên"]
    N3 --- N4["Đỉnh 4: giá trị 6<br/>dư 6 = t → cắt 3-4"]
```

Chi tiết từ dưới lên: đỉnh 4 đủ 6 nên cắt; đỉnh 3 còn 2; đỉnh 2 còn 2; đỉnh 1 có `2 + 2 + 2 = 6` nên cắt cạnh 0-1; gốc còn `6 = t`, cắt nốt và kết thúc với 0. Ba thành phần, xóa được 2 cạnh.

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["Tính total, thứ tự duyệt BFS từ đỉnh 0 và cha của từng đỉnh"] --> K["k = n"]
    K --> D{"total chia hết cho k?"}
    D -- "Không" --> Dec["k = k − 1"]
    D -- "Có" --> C["Duyệt ngược thứ tự BFS với t = total / k"]
    C --> Q{"Gốc còn dư 0<br/>và không đỉnh nào vượt t?"}
    Q -- "Có" --> R(["Trả về k − 1"])
    Q -- "Không" --> Dec
    Dec --> D
```

Duyệt **ngược thứ tự BFS** cho ta con trước cha mà không cần đệ quy, tránh tràn ngăn xếp khi cây là một đường dài.

### Các bước giải

1. Dựng danh sách kề; BFS từ đỉnh 0 để có thứ tự `order` và mảng `parent`.
2. `total = sum(nums)`.
3. Với `k` từ `n` giảm về 1, nếu `total % k == 0`, kiểm tra với `t = total / k`:
   chép `rest = nums`; duyệt `order` từ cuối về đầu; nếu `rest[u] > t` thì thất bại; nếu `rest[u] == t` thì đặt `rest[u] = 0`; cộng `rest[u]` vào `rest[parent[u]]`.
4. Trả về `k − 1` cho `k` đầu tiên qua được kiểm tra (`k = 1` luôn qua).

### Độ phức tạp

- **Thời gian:** O(n · d), với `d` là số ước của `total` không vượt `n` (nhỏ trong thực tế).
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng phụ.

### Sau bài này bạn nên biết

- "Chia thành các phần bằng nhau" → liệt kê **ước của tổng**: số ứng viên nhỏ hơn nhiều so với không gian tìm kiếm.
- Trên cây với giá trị **dương**, cắt tham lam ngay khi cây con đủ mục tiêu là đúng; nếu có giá trị âm hoặc 0 thì lập luận này không còn.
- Thứ tự BFS đảo ngược là cách hậu thứ tự không đệ quy rất gọn.
- Thử `k` từ lớn xuống nhỏ để dừng ngay ở đáp án tốt nhất.

### Bài nâng cao gợi ý

- [2872. Maximum Number of K-Divisible Components](#p2872): cùng kiểu cắt tham lam trên cây, điều kiện là chia hết cho `k`.
- [1339. Maximum Product of Splitted Binary Tree](13-cay-nhi-phan.md#p1339): dùng tổng cây con để đánh giá mọi cách cắt một cạnh.
- [2322. Minimum Score After Removals on a Tree](#p2322): cắt hai cạnh, cần tổng (XOR) cây con và quan hệ tổ tiên.
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): chia thành các phần tổng bằng nhau nhưng không có cấu trúc cây, phải quay lui.

### Bài liên quan (cùng tag)

- [1766. Tree of Coprimes](13-cay-nhi-phan.md#p1766) (Array, Depth-First Search, Math, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Math, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Depth-First Search, Math, Tree)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration, Math)
- [690. Employee Importance](#p0690) (Array, Depth-First Search, Tree)
- [1110. Delete Nodes And Return Forest](13-cay-nhi-phan.md#p1110) (Array, Depth-First Search, Tree)

---

## <a id="p2467"></a>2467. Most Profitable Path in a Tree

**Độ khó:** Trung bình · **Tag:** Array, Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/most-profitable-path-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2467-most-profitable-path-in-a-tree/)

### Bài toán hỏi gì

Một cây gốc tại nút 0, mỗi nút có một cánh cổng với số tiền (âm là phải trả, dương là được nhận). Alice đi từ gốc xuống một lá, đồng thời Bob đi từ nút của mình lên gốc, cùng tốc độ. Ai tới cổng trước thì lấy trọn số tiền; tới cùng lúc thì chia đôi; tới sau thì cổng đã mở, không được gì. Tìm **thu nhập ròng lớn nhất** Alice có thể đạt.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây cho mỗi lá mà Alice có thể chọn, mỗi lần đi lại cả đường của Bob: O(n²) với cây dạng chuỗi 10⁵ nút, quá chậm.
- **Quan sát 1: đường của Bob là cố định.** Bob không có lựa chọn: đường duy nhất từ nút của anh lên gốc. Chỉ cần biết **cha** của mỗi nút (BFS từ gốc) là đi ngược lên được, và ghi `bobTime[v]` = giây Bob tới `v`. Nút ngoài đường đi đó coi như Bob không bao giờ tới.
- **Quan sát 2: Alice tới `v` đúng ở giây `depth[v]`.** Vì cô chỉ đi xuống, không có đường vòng. Vậy phần Alice nhận ở `v` chỉ phụ thuộc vào nút `v`:
  - `depth[v] < bobTime[v]`: Alice tới trước, nhận `amount[v]`;
  - bằng nhau: chia đôi `amount[v] / 2` (đề đảm bảo số chẵn);
  - lớn hơn: Bob đã mở, nhận 0.
- **Hệ quả:** thu nhập tại `v` = thu nhập tại cha + phần nhận ở `v`. Đây là bài **tổng trên đường gốc → lá** quen thuộc; duyệt theo thứ tự BFS bảo đảm cha luôn được tính trước con. Đáp án là giá trị lớn nhất tại các lá.
- Mọi thứ viết bằng vòng lặp (không đệ quy) nên cây dạng chuỗi dài vẫn an toàn.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề từ danh sách cạnh.
- BFS để lấy cha và độ sâu: [102. Binary Tree Level Order Traversal](13-cay-nhi-phan.md#p0102).
- Tổng trên đường từ gốc tới lá: [112. Path Sum](13-cay-nhi-phan.md#p0112).

### Ý tưởng và sơ đồ

Ví dụ cạnh `0-1, 1-2, 1-3, 3-4`, Bob ở 3, `amount = [-2, 4, 2, -4, 6]`:

```mermaid
flowchart TD
    N0["Nút 0: depth 0, bobTime 2<br/>Alice trước: -2"] --> N1["Nút 1: depth 1, bobTime 1<br/>cùng lúc: 4/2 = 2"]
    N1 --> N2["Nút 2: lá, Bob không tới<br/>nhận 2, tổng -2 + 2 + 2 = 2"]
    N1 --> N3["Nút 3: depth 2, bobTime 0<br/>Bob đã mở: 0"]
    N3 --> N4["Nút 4: lá, Bob không tới<br/>nhận 6, tổng -2 + 2 + 0 + 6 = 6"]
```

Đáp án là 6 (đi tới lá 4). Quy tắc tính phần nhận tại một nút:

```mermaid
flowchart TD
    V["Nút v"] --> Q{"So sánh depth[v] và bobTime[v]"}
    Q -- "nhỏ hơn" --> A["Nhận amount[v]"]
    Q -- "bằng" --> B["Nhận amount[v] / 2"]
    Q -- "lớn hơn" --> C["Nhận 0"]
    A --> S["income[v] = income[cha] + phần nhận"]
    B --> S
    C --> S
```

### Các bước giải

1. Dựng danh sách kề.
2. BFS từ nút 0, ghi `parent`, `depth` và thứ tự duyệt.
3. Từ `bob` đi ngược theo `parent` tới gốc, gán `bobTime` lần lượt 0, 1, 2, ... (các nút khác để giá trị rất lớn).
4. Theo thứ tự BFS, tính `income[v] = income[parent[v]] + phần nhận tại v`.
5. Trả về giá trị lớn nhất của `income` tại các lá (nút khác gốc có đúng một láng giềng).

### Độ phức tạp

- **Thời gian:** O(n): một lần BFS, một lần đi theo đường của Bob, một lần duyệt các nút.
- **Bộ nhớ:** O(n) cho đồ thị và các mảng.

### Sau bài này bạn nên biết

- Khi một nhân vật **không có lựa chọn**, hãy tính sẵn toàn bộ hành trình của họ rồi coi như dữ liệu tĩnh.
- Thời điểm tới một nút trên cây (đi từ gốc xuống) chính là **độ sâu**: không cần mô phỏng thời gian.
- Gốc có thể chỉ có một láng giềng nhưng **không phải lá**: nhớ loại trừ nút 0 khi kiểm tra lá.
- Khởi tạo đáp án bằng âm vô cùng, vì mọi đường đi đều có thể lỗ.

### Bài nâng cao gợi ý

- [1377. Frog Position After T Seconds](#p1377): cũng di chuyển theo thời gian trên cây, kết hợp xác suất.
- [1443. Minimum Time to Collect All Apples in a Tree](#p1443): tính toán trên cây gốc từ danh sách cạnh.
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124): đường đi có tổng lớn nhất trong cây, không bắt buộc đi từ gốc.

### Bài liên quan (cùng tag)

- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [690. Employee Importance](#p0690) (Array, Breadth-First Search, Depth-First Search, Tree)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p2477"></a>2477. Minimum Fuel Cost to Report to the Capital

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/) · [Lời giải 4 ngôn ngữ](../../medium/2477-minimum-fuel-cost-to-report-to-the-capital/)

### Bài toán hỏi gì

Các thành phố nối với nhau thành một cây, thủ đô là đỉnh 0. Mỗi thành phố khác cử một đại diện lái xe về thủ đô; xe có số ghế cố định, đại diện được phép xuống xe này lên xe khác ở bất kỳ thành phố nào, và mỗi xe đi qua một con đường tốn một lít xăng. Tìm tổng lượng xăng ít nhất.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng xe, quyết định ai đi xe nào, gom ở đâu... Không gian lựa chọn khổng lồ, và rất khó chứng minh cách gom nào là tối ưu.
- **Đổi góc nhìn: đếm theo cạnh chứ không theo người.** Trong cây, đường từ một thành phố về thủ đô là duy nhất. Vậy cạnh nối đỉnh `u` với cha của nó được đi qua bởi **đúng** những đại diện nằm trong cây con của `u`, không hơn không kém.
- Nếu cây con của `u` có `size` người, thì để qua cạnh đó cần ít nhất `⌈size / seats⌉` xe, tức chừng ấy lít xăng. Đây là **cận dưới** không thể vượt qua.
- Cận dưới này **đạt được** cho mọi cạnh cùng lúc: cho mọi người gom lại tại `u` rồi chia đều vào ít xe nhất có thể trước khi đi tiếp. Quyền đổi xe ở mọi thành phố chính là điều làm phép gom này hợp lệ.
- Vậy đáp án = tổng `⌈size(u) / seats⌉` trên mọi đỉnh `u ≠ 0`. Bài toán tối ưu trở thành bài **tính kích thước cây con**.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề, duyệt DFS/BFS từ gốc.
- Tính kích thước cây con theo thứ tự hậu thứ tự (con trước, cha sau).
- Phép chia làm tròn lên: `⌈a / b⌉ = (a + b − 1) / b` với số nguyên dương.

### Ý tưởng và sơ đồ

Ví dụ `roads = [[3,1],[3,2],[1,0],[0,4],[0,5],[4,6]]`, `seats = 2`. Mỗi cạnh ghi số người đi qua và số xe cần:

```mermaid
flowchart TD
    N2["2"] -- "1 người → 1 xe" --> N3["3"]
    N3 -- "2 người → 1 xe" --> N1["1"]
    N1 -- "4 người → 2 xe" --> N0(["0: thủ đô"])
    N6["6"] -- "1 người → 1 xe" --> N4["4"]
    N4 -- "2 người → 1 xe" --> N0
    N5["5"] -- "1 người → 1 xe" --> N0
```

Đỉnh 3 có cây con {3, 2}, đỉnh 1 có cây con {1, 3, 2}... Cộng lại: 1 + 1 + 2 + 1 + 1 + 1 = 7 lít.

Để tính kích thước cây con mà không cần đệ quy sâu, ta ghi thứ tự thăm của DFS rồi duyệt **ngược** thứ tự đó, vì cha luôn được thăm trước con:

```mermaid
flowchart TD
    A["DFS lặp từ đỉnh 0:<br/>ghi parent[v] và order"] --> B["Duyệt order từ cuối về đầu"]
    B --> C{"u = 0?"}
    C -- "Có" --> B
    C -- "Không" --> D["fuel += ⌈size[u] / seats⌉"]
    D --> E["size[parent[u]] += size[u]"]
    E --> B
    B -- "hết đỉnh" --> F(["Trả về fuel"])
```

### Các bước giải

1. Dựng danh sách kề từ `roads`; số đỉnh là `len(roads) + 1`.
2. DFS lặp từ đỉnh 0, ghi cha của mỗi đỉnh và thứ tự thăm.
3. Khởi tạo `size[u] = 1` cho mọi đỉnh.
4. Duyệt thứ tự thăm từ cuối lên: với mỗi `u ≠ 0`, cộng `⌈size[u] / seats⌉` vào kết quả rồi cộng `size[u]` vào `size[parent[u]]`.
5. Trả về kết quả (dùng kiểu 64 bit trong C#).

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh được xử lý hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách kề, ngăn xếp và mảng kích thước.

### Sau bài này bạn nên biết

- **Đóng góp theo cạnh**: trong cây, nhiều đại lượng tổng (khoảng cách, chi phí di chuyển) tách được thành tổng trên từng cạnh, mỗi cạnh chỉ phụ thuộc vào kích thước cây con phía dưới.
- Tìm cận dưới cho từng phần rồi chứng minh có cách đạt đồng thời mọi cận là một lối tư duy tham lam rất mạnh.
- Thứ tự thăm DFS duyệt ngược cho ta hậu thứ tự mà không cần đệ quy, an toàn với cây dạng chuỗi dài 10⁵.
- Kết quả có thể vượt 2³¹ − 1 khi cây là một chuỗi dài và `seats = 1`; dùng `long`.

### Bài nâng cao gợi ý

- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): cùng ý tưởng đếm lưu lượng qua từng cạnh bằng thông tin cây con.
- [834. Sum of Distances in Tree](#p0834): tổng khoảng cách tách theo cạnh và kích thước cây con, thêm kỹ thuật đổi gốc.
- [1466. Reorder Routes to Make All Paths Lead to the City Zero](#p1466): cũng là cây có gốc ở đỉnh 0, xét hướng của từng cạnh.

### Bài liên quan (cùng tag)

- [1361. Validate Binary Tree Nodes](#p1361) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [1377. Frog Position After T Seconds](#p1377) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2368. Reachable Nodes With Restrictions](#p2368) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2467. Most Profitable Path in a Tree](#p2467) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [3203. Find Minimum Diameter After Merging Two Trees](#p3203) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p2492"></a>2492. Minimum Score of a Path Between Two Cities

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/) · [Lời giải 4 ngôn ngữ](../../medium/2492-minimum-score-of-a-path-between-two-cities/)

### Bài toán hỏi gì

Có `n` thành phố nối bởi các con đường hai chiều có độ dài. **Điểm** của một đường đi là độ dài con đường **ngắn nhất** trên đường đi đó, và đường đi được phép lặp lại thành phố lẫn con đường. Tìm điểm nhỏ nhất có thể của một đường đi từ thành phố 1 tới thành phố `n` (đề đảm bảo hai thành phố này liên thông).

### Cách nghĩ

- **Phản xạ sai:** thấy chữ "đường đi" và "nhỏ nhất" là nghĩ ngay tới Dijkstra. Nhưng điểm ở đây không phải tổng độ dài, mà là **min** các cạnh, và ta muốn min đó càng nhỏ càng tốt.
- **Câu hỏi mở khóa:** được phép đi lại thoải mái thì đường đi có thể "ghé qua" những cạnh nào? Từ thành phố 1, ta có thể đi tới bất kỳ cạnh nào trong **cùng thành phần liên thông**, đi qua nó, quay lại, rồi tiếp tục tới `n`.
- Vậy mọi cạnh trong thành phần liên thông chứa 1 (và cũng chứa `n`) đều có thể nằm trên đường đi, còn cạnh ở thành phần khác thì không bao giờ. Đáp án đơn giản là **cạnh ngắn nhất trong thành phần liên thông của thành phố 1**.
- Bài toán đường đi biến thành bài toán **liên thông**: dùng BFS/DFS hoặc Union-Find đều được. Union-Find gọn vì chỉ cần duyệt danh sách cạnh hai lần.

### Kiến thức cần có trước

- Thành phần liên thông của đồ thị vô hướng.
- Union-Find (Disjoint Set Union) với nén đường đi, hoặc BFS/DFS trên danh sách kề.
- Bài nền về đếm thành phần liên thông như [547. Number of Provinces](#p0547).

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, các đường `1-2 (9)`, `2-3 (6)`, `2-4 (5)`, `1-4 (7)`. Tất cả cùng một thành phần, cạnh ngắn nhất là `2-4` dài 5. Đường đi `1 → 2 → 4` đã đạt điểm 5.

```mermaid
flowchart LR
    C1(("1")) -- "9" --- C2(("2"))
    C2 -- "6" --- C3(("3"))
    C2 -- "5" --- C4(("4"))
    C1 -- "7" --- C4
```

Một ví dụ có hai thành phần: cạnh `3-4 (1)` rất ngắn nhưng nằm ở thành phần khác nên không dùng được.

```mermaid
flowchart TD
    subgraph A["Thành phần chứa 1 và n = 5"]
        N1(("1")) -- "8" --- N2(("2"))
        N2 -- "9" --- N5(("5"))
    end
    subgraph B["Thành phần khác"]
        N3(("3")) -- "1" --- N4(("4"))
    end
    A --> R(["Đáp án = 8, không phải 1"])
```

### Các bước giải

1. Khởi tạo `parent[i] = i` cho các thành phố 1..n.
2. Với mỗi con đường `(a, b, d)`, hợp nhất tập của `a` và `b`.
3. Lấy `root = find(1)`.
4. Duyệt lại các con đường; nếu `find(a) == root` thì cập nhật đáp án bằng `min(đáp án, d)`.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O((n + m) · α(n)), gần như tuyến tính.
- **Bộ nhớ:** O(n) cho mảng cha (BFS cần thêm O(n + m) cho danh sách kề).

### Sau bài này bạn nên biết

- **Đọc kỹ điều kiện "được lặp lại":** nó thường biến bài đường đi thành bài liên thông.
- Khi chi phí của đường đi là min (hoặc max) của các cạnh, hãy tự hỏi những cạnh nào **có thể** nằm trên đường đi, thay vì tìm một đường cụ thể.
- Kiểm tra một đầu mút là đủ: hai đầu của một cạnh luôn cùng thành phần.
- Union-Find không cần dựng danh sách kề, rất hợp với dữ liệu cho dưới dạng danh sách cạnh.

### Bài nâng cao gợi ý

- [1971. Find if Path Exists in Graph](#p1971): kiểm tra liên thông cơ bản bằng BFS hoặc Union-Find.
- [684. Redundant Connection](#p0684): Union-Find phát hiện cạnh tạo chu trình.
- [1631. Path With Minimum Effort](#p1631): chi phí đường đi là max các bước, giải bằng Dijkstra biến thể hoặc Union-Find theo cạnh tăng dần.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p2493"></a>2493. Divide Nodes Into the Maximum Number of Groups

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/) · [Lời giải 4 ngôn ngữ](../../hard/2493-divide-nodes-into-the-maximum-number-of-groups/)

### Bài toán hỏi gì

Chia các đỉnh của một đồ thị vô hướng (có thể không liên thông) vào các nhóm đánh số 1, 2, 3, ... sao cho hai đầu của mỗi cạnh luôn nằm ở hai nhóm có số thứ tự **chênh nhau đúng 1**. Tìm số nhóm lớn nhất có thể, hoặc trả về -1 nếu không có cách chia nào.

### Cách nghĩ

- **Khi nào bất khả thi?** Đi dọc một cạnh, số nhóm đổi đúng 1 nên **tính chẵn lẻ** đổi. Một chu trình độ dài lẻ sẽ quay về đỉnh xuất phát với tính chẵn lẻ khác, mâu thuẫn. Vậy đồ thị phải là **đồ thị hai phía**; có chu trình lẻ thì trả về -1.
- **Trong một thành phần liên thông, làm sao tối đa số nhóm?** Giả sử ta cố định đỉnh `s` ở nhóm thấp nhất. Mỗi bước dọc cạnh tăng số nhóm tối đa 1, nên đỉnh cách `s` khoảng cách `d` có số nhóm tối đa `d + 1`. Ngược lại, gán mỗi đỉnh vào nhóm `khoảng cách BFS + 1` luôn hợp lệ trong đồ thị hai phía: mọi cạnh nối hai tầng BFS liền kề. Vậy với `s` ở đáy, số nhóm tốt nhất chính là **số tầng BFS từ `s`**.
- Ta không biết đỉnh nào nên ở đáy, nhưng `n ≤ 500` nên cứ **BFS từ mọi đỉnh** và lấy số tầng lớn nhất trong thành phần đó.
- **Các thành phần độc lập:** nhóm của thành phần này không ràng buộc thành phần kia, ta có thể "xếp chồng" chúng lên nhau (dùng dải số nhóm riêng). Đáp án là **tổng** giá trị tốt nhất của từng thành phần.
- Phát hiện chu trình lẻ được làm luôn trong BFS: nếu một cạnh nối hai đỉnh có **cùng khoảng cách** tới `s`, đồ thị không phải hai phía.

### Kiến thức cần có trước

- BFS và khái niệm tầng / khoảng cách theo số cạnh.
- Đồ thị hai phía và tô màu hai màu.
- Tìm thành phần liên thông (DFS, BFS hoặc Union-Find), như [2492. Minimum Score of a Path Between Two Cities](#p2492).

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, các cạnh `1-2, 1-4, 1-5, 2-6, 2-3, 4-6`. BFS từ đỉnh 5 cho bốn tầng:

```mermaid
flowchart LR
    G1["Nhóm 1<br/>đỉnh 5"] --> G2["Nhóm 2<br/>đỉnh 1"]
    G2 --> G3["Nhóm 3<br/>đỉnh 2, 4"]
    G3 --> G4["Nhóm 4<br/>đỉnh 3, 6"]
```

Mọi cạnh đều nối hai nhóm liền kề, và không đỉnh xuất phát nào cho nhiều hơn 4 tầng, nên đáp án là 4.

Quy trình tổng thể:

```mermaid
flowchart TD
    A["Gán nhãn thành phần liên thông"] --> B["Với mỗi đỉnh s: BFS từ s"]
    B --> Q{"Có cạnh nối hai đỉnh<br/>cùng khoảng cách?"}
    Q -- "Có" --> X(["Trả về -1: có chu trình lẻ"])
    Q -- "Không" --> C["levels = số tầng BFS<br/>best[comp[s]] = max(best, levels)"]
    C --> B
    B -- "Đã xét hết đỉnh" --> S(["Trả về tổng best của mọi thành phần"])
```

### Các bước giải

1. Dựng danh sách kề và gán nhãn thành phần liên thông cho từng đỉnh.
2. Với mỗi đỉnh `s`: BFS tính khoảng cách; nếu gặp cạnh `(u, v)` với `dist[u] == dist[v]` thì trả về -1.
3. Số tầng của BFS là `khoảng cách lớn nhất + 1`; cập nhật giá trị lớn nhất cho thành phần chứa `s`.
4. Trả về tổng các giá trị lớn nhất của mọi thành phần.

### Độ phức tạp

- **Thời gian:** O(n · (n + m)), mỗi đỉnh một lần BFS. Với `n ≤ 500`, `m ≤ 10⁴` là khoảng 5 triệu thao tác.
- **Bộ nhớ:** O(n + m) cho danh sách kề, mảng khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- **Ràng buộc "chênh đúng 1" giữa hai đầu cạnh** chính là cấu trúc tầng của BFS; điều kiện tồn tại là đồ thị hai phía.
- Khi đáp án phụ thuộc vào việc chọn "gốc" và `n` nhỏ, **thử mọi gốc** là cách đơn giản và đúng.
- Bài toán trên đồ thị không liên thông thường tách được theo **từng thành phần**, rồi ghép kết quả (ở đây là cộng).
- Số tầng tốt nhất trong một thành phần hai phía chính là **đường kính** của nó cộng 1 (đường kính tính theo số cạnh).

### Bài nâng cao gợi ý

- [785. Is Graph Bipartite?](#p0785): bài nền kiểm tra đồ thị hai phía bằng BFS/DFS tô màu.
- [886. Possible Bipartition](#p0886): ứng dụng trực tiếp của tô màu hai phía.
- [310. Minimum Height Trees](#p0310): chọn gốc để tối ưu chiều cao, liên quan tới đường kính cây.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p2503"></a>2503. Maximum Number of Points From Grid Queries

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Breadth-First Search, Union-Find, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/) · [Lời giải 4 ngôn ngữ](../../hard/2503-maximum-number-of-points-from-grid-queries/)

### Bài toán hỏi gì

Cho một lưới số và nhiều truy vấn. Với mỗi truy vấn `q`, xuất phát từ ô trên cùng bên trái, chỉ được bước sang ô kề cạnh có giá trị **nhỏ hơn hẳn** `q`; điểm của truy vấn là số ô khác nhau đi tới được (0 nếu ngay ô đầu đã không nhỏ hơn `q`). Trả về điểm cho từng truy vấn.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn chạy một BFS mới: O(k · m · n). Với `k` tới 10^4 và lưới tới 10^5 ô, quá chậm.
- **Quan sát then chốt:** tập ô đi tới được **chỉ lớn dần** khi `q` tăng. Ô nào tới được với `q = 5` thì cũng tới được với `q = 6`. Vậy nếu xử lý truy vấn theo thứ tự tăng dần, ta có thể **tiếp tục** vùng loang cũ thay vì làm lại từ đầu. Đây là kỹ thuật **xử lý offline**: sắp xếp truy vấn, trả lời theo thứ tự thuận tiện, rồi ghi kết quả về đúng vị trí ban đầu.
- **Loang theo thứ tự nào?** Vùng hiện tại có một "biên" gồm các ô kề nhưng chưa vào. Với ngưỡng `q`, vùng mở rộng được khi và chỉ khi **ô biên nhỏ nhất** có giá trị `< q`. Câu hỏi "ô biên nhỏ nhất là ô nào?" chính là việc của **min-heap**. Kiểu loang này giống thuật toán Prim / Dijkstra với chi phí là giá trị ô.
- Mỗi ô vào heap đúng một lần và ra đúng một lần trong **toàn bộ** quá trình, nên tổng chi phí loang chỉ là O(m·n·log(m·n)).
- Cách khác: sắp xếp các ô theo giá trị và dùng Union-Find, mỗi truy vấn hợp các ô có giá trị `< q` rồi đếm kích thước thành phần chứa ô đầu. Heap thì trực tiếp hơn.

### Kiến thức cần có trước

- BFS/loang trên lưới với mảng đánh dấu đã thăm, như [200. Number of Islands](#p0200).
- Min-heap (hàng đợi ưu tiên): lấy phần tử nhỏ nhất trong O(log n).
- Sắp xếp chỉ số theo giá trị để xử lý truy vấn offline.

### Ý tưởng và sơ đồ

Lưới `[[1, 2, 3], [2, 5, 7], [3, 5, 1]]`, truy vấn `[5, 6, 2]` được xử lý theo thứ tự `2, 5, 6`:

```mermaid
flowchart LR
    Q2["q = 2<br/>lấy ô 1 (0,0)<br/>biên nhỏ nhất = 2"] -- "đếm = 1" --> Q5["q = 5<br/>lấy 2, 2, 3, 3<br/>biên nhỏ nhất = 5"]
    Q5 -- "đếm = 5" --> Q6["q = 6<br/>lấy 5, 5, 1<br/>biên nhỏ nhất = 7"]
    Q6 -- "đếm = 8" --> R(["Ghi lại theo vị trí gốc:<br/>[5, 8, 1]"])
```

Vòng lặp chính cho mỗi truy vấn:

```mermaid
flowchart TD
    S["Lấy truy vấn tiếp theo (đã sắp tăng)"] --> C{"heap không rỗng và<br/>đỉnh heap < q?"}
    C -- "có" --> P["Lấy ô nhỏ nhất ra, đếm + 1"]
    P --> N["Đẩy các ô kề chưa thăm vào heap,<br/>đánh dấu đã thăm"]
    N --> C
    C -- "không" --> W["answer[chỉ số gốc] = đếm"]
    W --> S
```

### Các bước giải

1. Sắp xếp chỉ số truy vấn theo giá trị truy vấn tăng dần.
2. Đẩy ô `(0, 0)` vào min-heap (khóa là giá trị ô) và đánh dấu đã thăm; `count = 0`.
3. Với mỗi truy vấn `q` theo thứ tự đã sắp: khi đỉnh heap `< q`, lấy ra, tăng `count`, đẩy các ô kề chưa thăm vào heap.
4. Gán `answer[chỉ số gốc] = count`.
5. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(m·n·log(m·n) + k log k): mỗi ô vào/ra heap một lần, cộng việc sắp xếp truy vấn.
- **Bộ nhớ:** O(m·n) cho heap và mảng đánh dấu.

### Sau bài này bạn nên biết

- Khi đáp án của truy vấn **đơn điệu** theo tham số, hãy nghĩ tới **xử lý offline**: sắp xếp truy vấn, tái sử dụng công việc đã làm.
- "Loang theo ô biên nhỏ nhất" bằng min-heap là mẫu chung cho các bài "đường đi có giá trị lớn nhất nhỏ nhất" trên lưới.
- Đánh dấu đã thăm **khi đẩy vào heap**, không phải khi lấy ra, để một ô không bị đẩy nhiều lần.
- Chú ý điều kiện **nhỏ hơn hẳn** (`<`), không phải `<=`; ô đầu tiên cũng phải thỏa điều kiện.
- Trong JS/TS không có heap sẵn, cần tự viết một binary heap nhỏ.

### Bài nâng cao gợi ý

- [778. Swim in Rising Water](#p0778): cùng ý tưởng loang theo ô nhỏ nhất bằng heap để tìm ngưỡng thấp nhất.
- [1631. Path With Minimum Effort](#p1631): Dijkstra/Union-Find trên lưới với chi phí là độ chênh lớn nhất.
- [1697. Checking Existence of Edge Length Limited Paths](#p1697): truy vấn offline sắp xếp + Union-Find, cùng tư duy "ngưỡng tăng dần".
- [407. Trapping Rain Water II](#p0407): loang từ biên bằng min-heap trên lưới.

### Bài liên quan (cùng tag)

- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [1631. Path With Minimum Effort](#p1631) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [2146. K Highest Ranked Items Within a Price Range](#p2146) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Sorting)
- [2617. Minimum Number of Visited Cells in a Grid](#p2617) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Matrix, Union-Find)

---

## <a id="p2508"></a>2508. Add Edges to Make Degrees of All Nodes Even

**Độ khó:** Khó · **Tag:** Hash Table, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/) · [Lời giải 4 ngôn ngữ](../../hard/2508-add-edges-to-make-degrees-of-all-nodes-even/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng (không có cạnh lặp, không có khuyên). Hỏi có thể thêm **tối đa hai cạnh mới** (cũng không lặp, không khuyên) để mọi đỉnh đều có bậc chẵn hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp cạnh có thể thêm: O(n⁴) lựa chọn, quá nhiều.
- **Quan sát về tính chẵn lẻ:** thêm một cạnh `u-v` chỉ đổi tính chẵn lẻ bậc của **đúng hai đỉnh** `u` và `v`. Vậy ta chỉ quan tâm tới tập các đỉnh bậc lẻ; các đỉnh bậc chẵn muốn giữ nguyên.
- Hai cạnh chạm tối đa bốn đỉnh, và số đỉnh bậc lẻ luôn chẵn (tổng bậc bằng hai lần số cạnh). Vậy chỉ có ba khả năng khả thi: **0, 2 hoặc 4** đỉnh lẻ; nhiều hơn là chắc chắn không được.
- Mỗi trường hợp nhỏ, phân tích trực tiếp:
  - **0 đỉnh lẻ:** xong.
  - **2 đỉnh lẻ `a`, `b`:** nếu chưa có cạnh `a-b` thì thêm nó. Nếu đã có, cần "đi vòng" qua một đỉnh thứ ba `c` không kề cả `a` lẫn `b`: thêm `a-c` và `b-c`, bậc của `c` tăng 2 nên vẫn chẵn.
  - **4 đỉnh lẻ:** phải ghép thành hai cặp, mỗi cặp một cạnh. Chỉ có **3 cách ghép**; thử cả ba.
- Kiểm tra "đã có cạnh chưa" cần nhanh, nên dùng **tập kề** (hash set) cho từng đỉnh.

### Kiến thức cần có trước

- Bậc của đỉnh, định lý bắt tay: số đỉnh bậc lẻ luôn chẵn.
- Danh sách kề dạng tập hợp băm để kiểm tra cạnh trong O(1).
- Tư duy "phân tích theo trường hợp" khi số lựa chọn bị giới hạn rất nhỏ.

### Ý tưởng và sơ đồ

Cây quyết định theo số đỉnh bậc lẻ:

```mermaid
flowchart TD
    S["Đếm các đỉnh bậc lẻ"] --> K{"Có bao nhiêu?"}
    K -- "0" --> T0(["true"])
    K -- "2: a, b" --> A{"a và b chưa kề?"}
    A -- "đúng" --> T1(["true: thêm a-b"])
    A -- "sai" --> C{"Có c khác a, b<br/>không kề cả a lẫn b?"}
    C -- "có" --> T2(["true: thêm a-c, b-c"])
    C -- "không" --> F1(["false"])
    K -- "4: a, b, c, d" --> P{"Một trong 3 cách ghép<br/>(ab,cd) (ac,bd) (ad,bc)<br/>dùng 2 cạnh chưa có?"}
    P -- "có" --> T3(["true"])
    P -- "không" --> F2(["false"])
    K -- "khác" --> F3(["false"])
```

Ví dụ hai đỉnh lẻ đã kề nhau, đi vòng qua đỉnh `c`:

```mermaid
flowchart LR
    A["a (lẻ)"] --- B["b (lẻ)"]
    A -. "cạnh mới" .- C["c (chẵn, không kề a, b)"]
    B -. "cạnh mới" .- C
```

Sau khi thêm, `a` và `b` mỗi đỉnh tăng 1 (thành chẵn), `c` tăng 2 (vẫn chẵn).

### Các bước giải

1. Dựng tập kề cho từng đỉnh và lấy danh sách đỉnh bậc lẻ.
2. Nếu không có đỉnh lẻ: trả về `true`.
3. Nếu có 2 đỉnh lẻ `a`, `b`: trả về `true` nếu `a-b` chưa có, hoặc tồn tại `c` khác `a`, `b` không kề cả hai; ngược lại `false`.
4. Nếu có 4 đỉnh lẻ: trả về `true` nếu một trong ba cách ghép cặp dùng hai cạnh đều chưa có.
5. Các trường hợp còn lại: `false`.

### Độ phức tạp

- **Thời gian:** O(n + m): dựng tập kề, và trường hợp 2 đỉnh lẻ quét tất cả đỉnh một lần.
- **Bộ nhớ:** O(n + m) cho các tập kề.

### Sau bài này bạn nên biết

- Bài toán về **tính chẵn lẻ của bậc** thường quy về tập đỉnh bậc lẻ; mỗi cạnh thêm vào lật đúng hai phần tử.
- Khi số thao tác cho phép rất nhỏ (tối đa 2 cạnh), hãy liệt kê trường hợp thay vì tìm kiếm.
- Đừng quên trường hợp "đi vòng qua đỉnh thứ ba": dễ bỏ sót khi hai đỉnh lẻ đã kề nhau.
- Đỉnh `c` không được trùng `a` hoặc `b` (không tạo khuyên), và không được kề `a` hay `b` (không tạo cạnh lặp).
- Đỉnh đánh số từ 1, chú ý kích thước mảng `n + 1`.

### Bài nâng cao gợi ý

- [332. Reconstruct Itinerary](#p0332): đường đi Euler, nơi điều kiện bậc chẵn/lẻ quyết định sự tồn tại.
- [753. Cracking the Safe](#p0753): dựng chu trình Euler trên đồ thị de Bruijn.
- [2497. Maximum Star Sum of a Graph](11-tham-lam.md#p2497): một bài đồ thị khác dựa trên danh sách kề và bậc của đỉnh.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Graph Theory, Hash Table)
- [924. Minimize Malware Spread](#p0924) (Graph Theory, Hash Table)
- [928. Minimize Malware Spread II](#p0928) (Graph Theory, Hash Table)
- [947. Most Stones Removed with Same Row or Column](#p0947) (Graph Theory, Hash Table)
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997) (Graph Theory, Hash Table)
- [1311. Get Watched Videos by Your Friends](#p1311) (Graph Theory, Hash Table)

---

## <a id="p2577"></a>2577. Minimum Time to Visit a Cell In a Grid

**Độ khó:** Khó · **Tag:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../hard/2577-minimum-time-to-visit-a-cell-in-a-grid/)

### Bài toán hỏi gì

Bắt đầu ở ô trên cùng bên trái tại thời điểm 0. Mỗi giây **bắt buộc** bước sang một ô kề cạnh, và chỉ được vào một ô khi đồng hồ đã đạt tới giá trị ghi trên ô đó. Tìm thời điểm sớm nhất tới được ô dưới cùng bên phải, hoặc -1 nếu không bao giờ tới được.

### Cách nghĩ

- **Ngây thơ:** BFS theo trạng thái `(ô, thời gian)`. Thời gian có thể tới 10^5 trên lưới 10^5 ô, số trạng thái quá lớn.
- **Quan sát 1: đi qua đi lại để chờ.** Không được đứng yên, nhưng có thể bước sang một ô đã đi được rồi bước về, tốn 2 giây. Vậy chỉ cần **thực hiện được một bước đầu tiên**, ta có thể chờ bao lâu tùy ý (theo bước 2 giây). Trường hợp duy nhất bị kẹt là ngay từ đầu: cả hai ô kề ô xuất phát đều đòi thời điểm lớn hơn 1. Khi đó đáp án là -1; ngược lại mọi ô đều tới được.
- **Quan sát 2: tính chẵn lẻ.** Lưới là đồ thị hai phía: mỗi bước đổi tính chẵn lẻ của `hàng + cột`, nên thời điểm có mặt ở ô `(r, c)` luôn cùng tính chẵn lẻ với `r + c`. Khi đến lượt sang ô kề có yêu cầu `g` mà `t + 1 < g`, ta đi qua đi lại cho tới khi đủ giờ: thời điểm vào ô là `g` nếu `g - (t + 1)` chẵn, ngược lại là `g + 1`.
- **Quan sát 3: đây là đường đi ngắn nhất.** Mỗi "cạnh" có chi phí phụ thuộc vào thời điểm tới, nhưng đến sớm hơn không bao giờ làm đến ô kế tiếp muộn hơn (hàm tăng đơn điệu). Điều này đủ để **Dijkstra** đúng: lấy ô có thời điểm nhỏ nhất ra khỏi hàng đợi ưu tiên rồi nới lỏng các ô kề.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên (min-heap).
- BFS trên lưới, bốn hướng di chuyển.
- Đồ thị hai phía và lập luận chẵn lẻ trên bàn cờ.
- Bài đường đi trên lưới có trọng số như [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064).

### Ý tưởng và sơ đồ

Tính thời điểm vào ô kề:

```mermaid
flowchart TD
    A["Đang ở ô u tại thời điểm t<br/>ô kề v có yêu cầu g"] --> B{"t + 1 ≥ g?"}
    B -- "Có" --> C(["Vào v lúc t + 1"])
    B -- "Không" --> D{"g - (t + 1) chẵn?"}
    D -- "Có" --> E(["Đi qua đi lại, vào v lúc g"])
    D -- "Không" --> F(["Đi qua đi lại, vào v lúc g + 1"])
```

Toàn bộ thuật toán:

```mermaid
flowchart TD
    S["grid[0][1] > 1 và grid[1][0] > 1?"] -- "Có" --> X(["Trả về -1"])
    S -- "Không" --> H["Đẩy (0, ô xuất phát) vào heap"]
    H --> P["Lấy ô có thời điểm nhỏ nhất"]
    P --> T{"Là ô đích?"}
    T -- "Có" --> R(["Trả về thời điểm"])
    T -- "Không" --> N["Nới lỏng 4 ô kề theo công thức trên"]
    N --> P
```

Ví dụ lưới `[[0,1],[2,5]]`: đến ô `(0,1)` lúc 1. Ô đích đòi 5, `t + 1 = 2`, hiệu 3 lẻ, nên vào lúc 6. Đúng với chẵn lẻ: ô `(1,1)` có `1 + 1` chẵn, thời điểm phải chẵn.

### Các bước giải

1. Nếu `grid[0][1] > 1` và `grid[1][0] > 1`, trả về -1.
2. Khởi tạo `dist` bằng vô cực, `dist[0][0] = 0`, đẩy `(0, 0, 0)` vào heap.
3. Lặp: lấy `(t, r, c)` nhỏ nhất; bỏ qua nếu `t > dist[r][c]`; nếu là ô đích, trả về `t`.
4. Với mỗi ô kề `(nr, nc)` yêu cầu `g`: `nt = t + 1`; nếu `nt < g` thì `nt = g + ((g - nt) & 1)`. Nếu `nt < dist[nr][nc]`, cập nhật và đẩy vào heap.

### Độ phức tạp

- **Thời gian:** O(m·n·log(m·n)), mỗi ô được đẩy vào heap một số lần giới hạn.
- **Bộ nhớ:** O(m·n) cho `dist` và heap.

### Sau bài này bạn nên biết

- **Chờ bằng cách đi qua đi lại** chỉ thay đổi thời gian theo bước 2: tính chẵn lẻ là bất biến cần nắm.
- Dijkstra vẫn đúng khi chi phí cạnh phụ thuộc thời điểm tới, miễn là "tới sớm hơn không bao giờ khiến đi tiếp muộn hơn" (tính FIFO).
- Kiểm tra trường hợp kẹt **ở ô xuất phát** trước; sau đó mọi ô đều tới được nên không cần xử lý -1 ở nơi khác.
- C# có sẵn `PriorityQueue`; JavaScript/TypeScript cần tự viết min-heap.

### Bài nâng cao gợi ý

- [778. Swim in Rising Water](#p0778): lưới có thời điểm mở ô, dùng Dijkstra hoặc tìm kiếm nhị phân.
- [1631. Path With Minimum Effort](#p1631): Dijkstra trên lưới với chi phí là cực đại chênh lệch.
- [743. Network Delay Time](#p0743): Dijkstra cơ bản trên đồ thị có trọng số.
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): đường đi ngắn nhất trên lưới với trọng số 0/1.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3341. Find Minimum Time to Reach Last Room I](#p3341) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3342. Find Minimum Time to Reach Last Room II](#p3342) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Graph Theory, Matrix)

---

## <a id="p2596"></a>2596. Check Knight Tour Configuration

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/check-knight-tour-configuration/) · [Lời giải 4 ngôn ngữ](../../medium/2596-check-knight-tour-configuration/)

### Bài toán hỏi gì

Một bàn cờ `n x n` chứa mỗi số từ `0` tới `n² - 1` đúng một lần; số trong ô cho biết quân mã đi tới ô đó ở bước thứ mấy. Kiểm tra xem đây có phải một hành trình hợp lệ của quân mã xuất phát từ góc trên bên trái hay không.

### Cách nghĩ

- **Cái bẫy:** thấy chữ "quân mã" và tag DFS/BFS, dễ nghĩ phải tìm đường đi. Nhưng đề **không** yêu cầu tìm hành trình: hành trình đã được ghi sẵn trên bàn cờ. Việc của ta chỉ là **kiểm tra**.
- **Tra ngược vị trí:** bàn cờ cho "ô → bước", ta cần "bước → ô". Một lượt duyệt bàn cờ lập bảng `pos[v] = (hàng, cột)`. Không có bảng này, mỗi bước lại phải quét cả bàn cờ để tìm số kế tiếp, tốn O(n⁴).
- **Điều kiện mỗi bước:** từ ô của bước `k - 1` sang ô của bước `k` phải là nước đi của mã: một tọa độ đổi 1, tọa độ kia đổi 2. Mẹo gọn: `|dr| · |dc| == 2`, vì tích bằng 2 chỉ xảy ra với cặp (1, 2) hoặc (2, 1).
- **Đừng quên điểm xuất phát:** ô `(0, 0)` phải chứa số 0. Một bàn cờ có thể có mọi bước đều đúng nước mã nhưng xuất phát sai chỗ.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều.
- Bảng tra ngược (giá trị → vị trí).
- Tám nước đi của quân mã trên bàn cờ.

### Ý tưởng và sơ đồ

Ví dụ bàn cờ 3 x 3 `[[0,3,6],[5,8,1],[2,7,4]]`: bước 0 ở `(0,0)`, bước 1 ở `(1,2)` (đổi 1 hàng, 2 cột: hợp lệ), bước 2 ở `(2,0)` (đổi 1 hàng, 2 cột: hợp lệ), ..., bước 7 ở `(2,1)` và bước 8 ở `(1,1)`: chỉ đổi 1 hàng, 0 cột, không phải nước mã, nên trả về sai.

```mermaid
flowchart TD
    S{"grid[0][0] == 0?"} -- "Không" --> F(["false"])
    S -- "Có" --> P["Lập pos[v] = (hàng, cột)<br/>cho mọi giá trị v"]
    P --> L["k = 1 .. n² - 1"]
    L --> Q{"|dr| · |dc| == 2<br/>giữa bước k - 1 và k?"}
    Q -- "Không" --> F
    Q -- "Có, còn bước" --> L
    Q -- "Có, hết bước" --> T(["true"])
```

```mermaid
flowchart LR
    A["(dr, dc) = (1, 2)<br/>tích 2: hợp lệ"] --- B["(2, 1)<br/>tích 2: hợp lệ"]
    B --- C["(1, 1)<br/>tích 1: sai"]
    C --- D["(2, 2)<br/>tích 4: sai"]
    D --- E["(0, 2)<br/>tích 0: sai"]
```

### Các bước giải

1. Nếu `grid[0][0] != 0`, trả về `false`.
2. Duyệt bàn cờ, lưu `row[v]`, `col[v]` cho mỗi giá trị `v`.
3. Với `k` từ 1 tới `n² - 1`, tính `dr`, `dc` giữa bước `k - 1` và `k`; nếu `|dr| · |dc| != 2` thì trả về `false`.
4. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n²): một lượt lập bảng, một lượt kiểm tra.
- **Bộ nhớ:** O(n²) cho bảng vị trí.

### Sau bài này bạn nên biết

- Phân biệt bài **kiểm tra** một cấu hình với bài **tìm** cấu hình: kiểm tra thường chỉ là mô phỏng tuyến tính.
- Khi cần đi theo thứ tự giá trị, hãy lập **bảng tra ngược** giá trị → vị trí.
- Mẹo `|dr| · |dc| == 2` thay cho việc liệt kê tám hướng của quân mã.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): một bài kiểm tra cấu hình bàn cờ khác (Sudoku hợp lệ).
- [688. Knight Probability in Chessboard](10-quy-hoach-dong.md#p0688): quân mã đi ngẫu nhiên, quy hoạch động theo số bước.
- [935. Knight Dialer](10-quy-hoach-dong.md#p0935): đếm số dãy nước mã trên bàn phím số bằng quy hoạch động.

### Bài liên quan (cùng tag)

- [749. Contain Virus](#p0749) (Array, Breadth-First Search, Depth-First Search, Matrix, Simulation)
- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p2603"></a>2603. Collect Coins in a Tree

**Độ khó:** Khó · **Tag:** Array, Tree, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/collect-coins-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2603-collect-coins-in-a-tree/)

### Bài toán hỏi gì

Một cây có một số đỉnh chứa đồng xu. Đứng ở một đỉnh thì nhặt được mọi đồng xu cách đỉnh đó không quá 2 cạnh. Chọn điểm xuất phát tùy ý, phải nhặt hết đồng xu rồi quay về điểm xuất phát; tìm số cạnh phải đi ít nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm xuất phát rồi mô phỏng hành trình. Vừa chậm vừa khó định nghĩa hành trình tối ưu.
- **Quan sát 1:** một hành trình khép kín trên cây đi qua một tập đỉnh **liên thông** và mỗi cạnh của tập đó đúng **hai lần** (đi và về). Vậy bài toán trở thành: tìm cây con nhỏ nhất sao cho mọi đồng xu cách cây con đó không quá 2. Đáp án là `2 × (số cạnh của cây con)`.
- **Quan sát 2:** một **lá không có xu** chẳng bao giờ cần ghé; xóa nó đi. Xóa xong có thể lộ ra lá mới không có xu, nên lặp lại như **sắp xếp topo** trên cây (bóc lá dần).
- **Quan sát 3:** giờ mọi lá đều có xu. Đồng xu ở lá được nhặt từ đỉnh cách nó 2 cạnh, nên ta không cần đứng ở lá, cũng không cần đứng ở cha của lá. Vậy bóc **toàn bộ lá hai lượt**.
- Phần còn lại chính là cây con phải đi qua. Với `r` đỉnh còn lại, đáp án là `2·(r - 1)`, hoặc 0 nếu không còn gì.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề và bậc của đỉnh.
- Kỹ thuật bóc lá bằng hàng đợi (giống thuật toán Kahn của sắp xếp topo).
- Tính chất: cây `r` đỉnh có `r - 1` cạnh.

### Ý tưởng và sơ đồ

Ví dụ đường thẳng `0 - 1 - 2 - 3 - 4 - 5`, xu ở đỉnh 0 và 5:

```mermaid
flowchart LR
    A["Ban đầu: 0-1-2-3-4-5<br/>xu ở 0 và 5"] --> B["Bước 1: không có lá<br/>nào thiếu xu"]
    B --> C["Bóc lá lượt 1:<br/>xóa 0 và 5 → 1-2-3-4"]
    C --> D["Bóc lá lượt 2:<br/>xóa 1 và 4 → 2-3"]
    D --> R(["Còn 2 đỉnh, 1 cạnh<br/>đáp án 2"])
```

Đứng ở đỉnh 2 nhặt xu ở 0, sang đỉnh 3 nhặt xu ở 5, rồi quay lại: đúng 2 cạnh.

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["Dựng danh sách kề, bậc"] --> Q["Hàng đợi: lá không có xu"]
    Q --> P{"Hàng đợi rỗng?"}
    P -- "Chưa" --> RM["Xóa lá u, giảm bậc hàng xóm v<br/>v thành lá không xu thì đẩy vào"] --> P
    P -- "Rồi" --> T1["Xóa mọi lá hiện tại (lượt 1)"]
    T1 --> T2["Xóa mọi lá hiện tại (lượt 2)"]
    T2 --> C(["r đỉnh còn lại<br/>đáp án max(0, 2·(r - 1))"])
```

Lưu ý: hai lượt bóc lá phải xóa **tất cả lá cùng lúc** trong một lượt, không được để lá mới sinh ra trong lượt 1 bị xóa luôn trong lượt 1.

### Các bước giải

1. Dựng danh sách kề và mảng bậc.
2. Đưa mọi lá không có xu vào hàng đợi; lấy ra từng đỉnh, đánh dấu đã xóa, giảm bậc hàng xóm và đẩy hàng xóm nếu nó trở thành lá không có xu.
3. Lặp hai lần: gom mọi đỉnh chưa xóa có bậc 1, xóa cả nhóm, rồi giảm bậc hàng xóm.
4. Đếm số đỉnh còn lại `r`, trả về `max(0, 2·(r - 1))`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh bị xóa một lần, mỗi cạnh được xét một số lần cố định.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng đánh dấu.

### Sau bài này bạn nên biết

- Hành trình khép kín trên cây = **2 × số cạnh** của cây con được ghé. Đổi bài "đường đi" thành bài "chọn cây con".
- **Bóc lá theo lớp** là công cụ mạnh trên cây: tìm tâm cây, loại bỏ phần thừa, xử lý "bán kính" k.
- Cạm bẫy: nếu còn 0 hoặc 1 đỉnh thì đáp án là 0, nhớ chặn bằng `max(0, ...)`.

### Bài nâng cao gợi ý

- [310. Minimum Height Trees](#p0310): bóc lá theo lớp để tìm tâm của cây.
- [834. Sum of Distances in Tree](#p0834): một bài cây khó khác về tổng khoảng cách, dùng đổi gốc.
- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): đếm số lần đồng xu đi qua mỗi cạnh.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Graph Theory, Topological Sort, Tree)
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246) (Array, Graph Theory, Topological Sort, Tree)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Graph Theory, Topological Sort)
- [851. Loud and Rich](#p0851) (Array, Graph Theory, Topological Sort)
- [1591. Strange Printer II](#p1591) (Array, Graph Theory, Topological Sort)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Graph Theory, Topological Sort)

---

## <a id="p2608"></a>2608. Shortest Cycle in a Graph

**Độ khó:** Khó · **Tag:** Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-cycle-in-a-graph/) · [Lời giải 4 ngôn ngữ](../../hard/2608-shortest-cycle-in-a-graph/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng đơn (không có cạnh lặp, không có khuyên). Tìm độ dài **chu trình ngắn nhất** của đồ thị, hoặc trả về -1 nếu đồ thị không có chu trình.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chu trình bằng DFS: số chu trình có thể bùng nổ theo cấp số mũ.
- **Cách khác dễ hiểu:** chu trình ngắn nhất đi qua cạnh `u - v` dài bằng `1 +` khoảng cách ngắn nhất từ `u` tới `v` khi **bỏ cạnh đó đi**. Thử bỏ từng cạnh rồi BFS: O(m·(n + m)), chạy được nhưng có cách gọn hơn.
- **Ý chính:** chạy BFS từ một đỉnh nguồn `s`. Cây BFS không có chu trình, nên mọi chu trình phải dùng một **cạnh không thuộc cây**. Khi BFS gặp cạnh `u - v` mà `v` đã được thăm và `v` không phải cha của `u`, ta có một vòng khép kín gồm đường cây từ `s` tới `u`, cạnh `u - v` và đường cây từ `v` về `s`, dài `dist[u] + dist[v] + 1`.
- Giá trị đó có thể **lớn hơn** chu trình thật (hai đường từ `s` có thể chung một đoạn đầu), nhưng không bao giờ nhỏ hơn độ dài của một chu trình có thật. Và nếu `s` nằm **trên** một chu trình ngắn nhất thì BFS từ `s` ghi nhận đúng độ dài đó. Lấy min trên mọi nguồn là ra đáp án.
- Với n, m ≤ 1000, chạy n lần BFS (mỗi lần O(n + m)) là thoải mái.

### Kiến thức cần có trước

- BFS và khoảng cách ngắn nhất trên đồ thị không trọng số.
- Cây BFS, cạnh cây và cạnh không thuộc cây.
- Danh sách kề cho đồ thị vô hướng.

### Ý tưởng và sơ đồ

Ví dụ một tam giác `0 - 1 - 2 - 0`, BFS từ 0:

```mermaid
flowchart TD
    S["Nguồn 0, dist = 0"] --> A["Thăm 1: dist 1, cha 0"]
    S --> B["Thăm 2: dist 1, cha 0"]
    A --> C{"Từ 1 xét cạnh 1 - 2<br/>2 đã thăm, không phải cha"}
    C --> R(["Chu trình: 1 + 1 + 1 = 3"])
```

Quyết định khi duyệt mỗi cạnh trong BFS:

```mermaid
flowchart TD
    E["Lấy u từ hàng đợi, xét cạnh u - v"] --> Q1{"v chưa thăm?"}
    Q1 -- "Đúng" --> T["dist[v] = dist[u] + 1<br/>cha[v] = u, đẩy v"]
    Q1 -- "Sai" --> Q2{"v là cha của u?"}
    Q2 -- "Đúng" --> SKIP["Bỏ qua (cạnh cây đi ngược)"]
    Q2 -- "Sai" --> UPD["best = min(best, dist[u] + dist[v] + 1)"]
```

Vì sao phải kiểm tra cha: trong đồ thị vô hướng, cạnh cây `cha - con` xuất hiện ở cả hai danh sách kề; nếu không loại nó, ta sẽ "thấy" một chu trình giả dài 2.

### Các bước giải

1. Dựng danh sách kề.
2. Với mỗi đỉnh nguồn: khởi tạo `dist = -1`, `cha = -1`, BFS.
3. Với mỗi cạnh `u - v` khi duyệt: nếu `v` mới thì gán khoảng cách, cha và đẩy vào hàng đợi; nếu `v` đã thăm và không phải cha của `u` thì cập nhật `best`.
4. Trả về `best`, hoặc -1 nếu chưa từng cập nhật.

### Độ phức tạp

- **Thời gian:** O(n·(n + m)): n lần BFS.
- **Bộ nhớ:** O(n + m) cho danh sách kề và các mảng BFS.

### Sau bài này bạn nên biết

- **Chu trình = cạnh không thuộc cây** (cây BFS/DFS): đây là cách nhìn chuẩn để tìm chu trình.
- Một ước lượng "có thể lớn hơn nhưng không bao giờ nhỏ hơn đáp án, và đúng ở ít nhất một nguồn" đủ để lấy min trên mọi nguồn.
- Cạm bẫy: quên loại cạnh về cha trong đồ thị vô hướng; dùng DFS thay BFS sẽ không cho độ dài ngắn nhất.

### Bài nâng cao gợi ý

- [684. Redundant Connection](#p0684): tìm cạnh tạo chu trình trong đồ thị gần là cây.
- [2360. Longest Cycle in a Graph](#p2360): chu trình dài nhất khi mỗi đỉnh có tối đa một cạnh đi ra.
- [207. Course Schedule](#p0207): phát hiện chu trình trên đồ thị có hướng.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Graph Theory)

---

## <a id="p2612"></a>2612. Minimum Reverse Operations

**Độ khó:** Khó · **Tag:** Array, Hash Table, Breadth-First Search, Union-Find, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-reverse-operations/) · [Lời giải 4 ngôn ngữ](../../hard/2612-minimum-reverse-operations/)

### Bài toán hỏi gì

Một mảng dài `n` có duy nhất một số 1 ở vị trí `p`, còn lại là 0. Mỗi thao tác đảo ngược một đoạn con dài đúng `k`, nhưng số 1 không bao giờ được rơi vào các vị trí bị cấm. Với mọi vị trí, tìm số thao tác ít nhất để đưa số 1 tới đó, hoặc -1 nếu không thể.

### Cách nghĩ

- **Mô hình:** mỗi vị trí là một đỉnh, mỗi phép đảo là một cạnh, các cạnh không trọng số. "Ít thao tác nhất" → **BFS** từ `p`.
- **Vấn đề:** từ một vị trí có tới `k` phép đảo khác nhau. BFS thẳng tốn O(n·k), với n, k đến 10^5 là quá chậm.
- **Nhìn kỹ các cạnh:** đảo đoạn bắt đầu tại `s` (chứa `i`, tức `s ≤ i ≤ s + k - 1`) đưa `i` tới `2s + k - 1 - i`. Khi `s` chạy trong `[max(0, i - k + 1), min(i, n - k)]`, các đích tạo thành một **cấp số cộng bước 2** từ `lo` tới `hi`, tất cả **cùng tính chẵn lẻ**.
- **Câu hỏi đúng:** BFS chỉ cần mỗi đỉnh được phát hiện một lần. Nếu ta liệt kê được nhanh **các vị trí chưa thăm** trong `[lo, hi]` cùng tính chẵn lẻ, mỗi vị trí chỉ bị xử lý một lần và tổng chi phí gần như tuyến tính.
- **Công cụ:** mảng con trỏ "phần tử chưa thăm kế tiếp" (union-find có nén đường). Khi vị trí `j` bị lấy, nối `j → j + 2`; hàm `find(j)` nhảy qua mọi vị trí đã thăm hoặc bị cấm. Cũng có thể dùng hai tập có thứ tự (chẵn/lẻ), nhưng union-find gọn hơn.

### Kiến thức cần có trước

- BFS tìm đường đi ngắn nhất trên đồ thị không trọng số.
- Union-find với nén đường, dùng làm cấu trúc "phần tử còn lại kế tiếp".
- Kỹ năng tính chỉ số khi đảo đoạn: phần tử ở vị trí `i` trong đoạn `[s, s + k - 1]` chuyển tới `s + (s + k - 1) - i`.

### Ý tưởng và sơ đồ

Các đích từ vị trí `i` với `n = 7`, `k = 4`, `i = 3`: `s` chạy từ 0 đến 3, đích là `2s + 3 - 3 = 2s`:

```mermaid
flowchart LR
    I["i = 3"] -- "s = 0" --> A["0"]
    I -- "s = 1" --> B["2"]
    I -- "s = 2" --> C["4"]
    I -- "s = 3" --> D["6"]
```

Đích là `0, 2, 4, 6`: một dải cùng tính chẵn, bước 2. Vì thế ta chỉ cần "lấy các vị trí chưa thăm trong dải".

Con trỏ nhảy qua phần tử đã lấy (một lớp chẵn lẻ):

```mermaid
flowchart LR
    F["find(0)"] --> P0["0: đã lấy<br/>nxt = 2"]
    P0 --> P2["2: đã lấy<br/>nxt = 4"]
    P2 --> P4(["4: còn, nxt = 4<br/>trả về 4"])
```

Sau lần gọi này, nén đường gán thẳng `nxt[0] = nxt[2] = 4`, nên lần sau chỉ cần một bước nhảy.

Vòng BFS:

```mermaid
flowchart TD
    S["nxt[j] = j; xóa p và các vị trí cấm<br/>ans[p] = 0, hàng đợi [p]"] --> Q["Lấy i khỏi hàng đợi"]
    Q --> R["lo = 2·max(0, i-k+1) + k-1-i<br/>hi = 2·min(i, n-k) + k-1-i"]
    R --> J["j = find(lo)"]
    J --> C{"j ≤ hi?"}
    C -- "Có" --> T["ans[j] = ans[i] + 1<br/>đẩy j, nxt[j] = j + 2<br/>j = find(j + 2)"] --> C
    C -- "Không" --> Q
```

Hai vị trí `n` và `n + 1` là lính canh (một cho mỗi tính chẵn lẻ), không bao giờ bị xóa, nên `find` luôn dừng.

### Các bước giải

1. Tạo `nxt[j] = j` cho `j` từ 0 đến `n + 1`.
2. Xóa `p` và các vị trí cấm (`nxt[j] = j + 2`); `ans` toàn -1, `ans[p] = 0`.
3. BFS: với mỗi `i` lấy ra, tính `lo`, `hi`; duyệt `j = find(lo)` khi `j ≤ hi`: gán `ans[j]`, đẩy vào hàng đợi, xóa `j`, chuyển sang `find(j + 2)`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n log n) trong trường hợp xấu, thực tế gần tuyến tính: mỗi vị trí bị xóa một lần, nén đường giữ các bước nhảy ngắn.
- **Bộ nhớ:** O(n) cho `nxt`, `ans` và hàng đợi.

### Sau bài này bạn nên biết

- BFS có quá nhiều cạnh nhưng hàng xóm là **một dải liên tiếp**: chỉ cần cấu trúc lấy nhanh "phần tử chưa thăm trong dải".
- Union-find "nhảy tới phần tử còn lại kế tiếp" là mẹo kinh điển cho bài xóa phần tử khỏi dãy.
- Cạm bẫy: tính sai biên `lo`, `hi` khi đoạn chạm đầu hoặc cuối mảng; quên tách theo **tính chẵn lẻ**; `k = 1` thì không đi đâu được.

### Bài nâng cao gợi ý

- [1306. Jump Game III](#p1306): BFS trên vị trí mảng, bản cơ bản.
- [1345. Jump Game IV](#p1345): BFS với nhiều cạnh, mẹo xóa nhóm sau khi dùng để tránh O(n²).
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871): hàng xóm là một dải, xử lý bằng cửa sổ trượt thay vì duyệt từng cạnh.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Hash Table, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Hash Table, Union-Find)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Hash Table, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Hash Table, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (Array, Breadth-First Search, Hash Table, Union-Find)

---

## <a id="p2617"></a>2617. Minimum Number of Visited Cells in a Grid

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../hard/2617-minimum-number-of-visited-cells-in-a-grid/)

### Bài toán hỏi gì

Trên một lưới, từ ô góc trên trái, giá trị của mỗi ô cho biết ta được nhảy tối đa bao xa sang **phải** (trong cùng hàng) hoặc xuống **dưới** (trong cùng cột). Tìm số ô ít nhất phải đi qua (tính cả ô đầu và ô cuối) để tới ô góc dưới phải, hoặc -1 nếu không tới được.

### Cách nghĩ

- **Mô hình hoá:** mỗi bước nhảy tốn như nhau, nên đây là bài **đường đi ngắn nhất trên đồ thị không trọng số**: BFS là đủ.
- **Vấn đề:** BFS ngây thơ duyệt mọi cạnh. Một ô có thể nhảy tới tới `m + n` ô, tổng công việc O(mn(m + n)), quá chậm khi lưới lớn (mn tới 10^5 nhưng một chiều có thể dài 10^5).
- **Quan sát then chốt:** trong BFS, một ô được chạm tới **lần đầu tiên** đã mang khoảng cách cuối cùng. Những lần chạm sau là lãng phí. Vậy khi mở rộng một ô, ta chỉ muốn **liệt kê các ô chưa thăm** trong đoạn hàng (hoặc đoạn cột) mà nó nhảy tới, và bỏ qua hẳn các ô đã thăm.
- **Công cụ:** "tìm phần tử chưa xoá kế tiếp từ vị trí `j`" là đúng việc của **union-find trên chỉ số**: khi xoá `j`, nối `j` vào `j + 1`; `find(j)` trả về chỉ số chưa xoá nhỏ nhất ≥ `j`. Mỗi hàng một cấu trúc, mỗi cột một cấu trúc.
- Kết quả: mỗi ô được thăm đúng một lần, mỗi lần `find` gần như O(1), tổng gần tuyến tính theo số ô.
- (Cách khác cũng phổ biến: quy hoạch động theo thứ tự hàng/cột với một hàng đợi ưu tiên cho mỗi hàng và mỗi cột.)

### Kiến thức cần có trước

- BFS cho đường đi ngắn nhất không trọng số.
- Union-find với nén đường (path compression).
- Bài nhảy cơ bản [45. Jump Game II](11-tham-lam.md#p0045) (Jump Game II): BFS theo "tầng" trên mảng một chiều.

### Ý tưởng và sơ đồ

Với lưới `[[3,4,2,1],[4,2,3,1],[2,1,0,0],[2,4,0,0]]`, BFS lan theo tầng:

```mermaid
flowchart LR
    A["(0,0) d = 1<br/>giá trị 3"] --> B["d = 2: (0,1), (0,2), (0,3)<br/>(1,0), (2,0), (3,0)"]
    B --> C["d = 3: từ (0,1) tới (1,1), (2,1), (3,1)<br/>từ (0,2) tới (1,2), (2,2)<br/>..."]
    C --> D["d = 4: ô (3,3) được chạm"]
    D --> R(["trả về 4"])
```

Cơ chế "bỏ qua ô đã thăm" trong một hàng:

```mermaid
flowchart TD
    P["Mở rộng ô (i, j), giá trị g"] --> F["k = find(rowNext[i], j + 1)"]
    F --> Q{"k <= min(j + g, n - 1)?"}
    Q -- "Có" --> V["thăm (i, k), d + 1<br/>xoá k khỏi hàng i và i khỏi cột k"]
    V --> N["k = find(rowNext[i], k + 1)"] --> Q
    Q -- "Không" --> C["làm tương tự với cột j<br/>bằng colNext[j]"]
```

Chú ý: khi thăm `(i, k)` ta xoá nó **cả trong hàng `i` lẫn trong cột `k`**, vì sau này nó có thể bị chạm từ một ô cùng cột.

### Các bước giải

1. Với mỗi hàng tạo mảng cha `rowNext[i]` cho các cột `0..n` (cột `n` là lính canh), với mỗi cột tạo `colNext[j]` cho các hàng `0..m`.
2. Thăm `(0, 0)` với khoảng cách 1: ghi khoảng cách, đẩy vào hàng đợi, xoá khỏi hàng và cột.
3. Lấy ô `(i, j)` ra; nếu là ô đích thì trả về khoảng cách.
4. Duyệt các cột chưa thăm `k` trong `[j + 1, j + g]` của hàng `i` bằng `find`, thăm từng ô với khoảng cách `d + 1`.
5. Làm tương tự với các hàng chưa thăm trong `[i + 1, i + g]` của cột `j`.
6. Hết hàng đợi mà chưa tới đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(mn · α(mn)), mỗi ô vào hàng đợi một lần, mỗi `find` gần như hằng số.
- **Bộ nhớ:** O(mn) cho các mảng cha, khoảng cách và hàng đợi.

### Sau bài này bạn nên biết

- BFS chỉ cần thăm mỗi đỉnh **một lần**; khi số cạnh quá lớn, hãy tìm cách liệt kê **chỉ các đỉnh chưa thăm**.
- Mẹo union-find "con trỏ tới phần tử chưa xoá kế tiếp" dùng được ở rất nhiều nơi: tô màu đoạn, xoá phần tử khỏi dãy, BFS trên khoảng.
- Đừng quên ô đầu tiên cũng được tính: lưới 1×1 cho đáp án 1.
- Một ô có thể được chạm từ hàng lẫn từ cột, nên phải đánh dấu đã thăm ở **cả hai** cấu trúc.

### Bài nâng cao gợi ý

- [45. Jump Game II](11-tham-lam.md#p0045): phiên bản một chiều, BFS theo tầng với đoạn nhảy liên tục.
- [1345. Jump Game IV](#p1345): BFS mà một đỉnh có rất nhiều cạnh; phải xoá danh sách cạnh sau khi dùng để tránh duyệt lại.
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871): nhảy trong một đoạn, cần kỹ thuật tránh duyệt lại vùng đã xét.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): nhảy trong cửa sổ, kết hợp quy hoạch động với hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [1504. Count Submatrices With All Ones](07-ngan-xep.md#p1504) (Array, Dynamic Programming, Matrix, Monotonic Stack, Stack)
- [1631. Path With Minimum Effort](#p1631) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [2503. Maximum Number of Points From Grid Queries](#p2503) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)
- [2812. Find the Safest Path in a Grid](08-tim-kiem-nhi-phan.md#p2812) (Array, Breadth-First Search, Heap (Priority Queue), Matrix, Union-Find)

---

## <a id="p2642"></a>2642. Design Graph With Shortest Path Calculator

**Độ khó:** Khó · **Tag:** Graph Theory, Design, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/) · [Lời giải 4 ngôn ngữ](../../hard/2642-design-graph-with-shortest-path-calculator/)

### Bài toán hỏi gì

Thiết kế một lớp quản lý đồ thị có hướng, có trọng số dương: khởi tạo với `n` đỉnh và danh sách cạnh, cho phép thêm cạnh mới bất cứ lúc nào, và trả lời truy vấn chi phí nhỏ nhất đi từ đỉnh này tới đỉnh kia (`-1` nếu không có đường).

### Cách nghĩ

- **Trọng số đều dương** ⇒ mỗi truy vấn là bài đường đi ngắn nhất một nguồn: **Dijkstra**.
- **Câu hỏi thiết kế:** tính trước hay tính khi cần? Có hai hướng:
  - Tính khi cần: lưu danh sách kề, `addEdge` chỉ là thêm vào danh sách (O(1)), mỗi truy vấn chạy Dijkstra.
  - Tính trước: Floyd-Warshall trong hàm khởi tạo (O(n³)), mỗi cạnh mới `a → b` cập nhật mọi cặp trong O(n²) bằng `dist[i][j] = min(dist[i][j], dist[i][a] + cost + dist[b][j])`, truy vấn O(1).
- Hướng nào tốt hơn phụ thuộc vào **tỉ lệ thao tác**. Ở đây n ≤ 100 và số lần gọi mỗi loại chỉ vài trăm, cả hai đều qua; hướng "tính khi cần" đơn giản hơn và không lãng phí khi có nhiều cạnh được thêm mà ít truy vấn.
- Hai mẹo nhỏ cho Dijkstra: dừng ngay khi `node2` được lấy ra khỏi heap (khoảng cách đã chốt), và bỏ qua mục cũ trong heap thay vì cài đặt "giảm khóa".

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- Heap nhỏ nhất (`heapq` trong Python, `PriorityQueue` trong C#; JS/TS phải tự viết).
- Thuật toán Dijkstra và lý do nó cần trọng số không âm.

### Ý tưởng và sơ đồ

Cấu trúc lớp và hai thao tác chính:

```mermaid
flowchart LR
    C["Graph(n, edges)<br/>tạo n danh sách kề"] --> ADJ[("adj[u]: (v, cost)")]
    AE["addEdge([a, b, cost])"] -- "thêm (b, cost) vào adj[a]" --> ADJ
    SP["shortestPath(x, y)"] -- "Dijkstra từ x" --> ADJ
    SP --> OUT(["khoảng cách hoặc -1"])
```

Vòng lặp Dijkstra với điểm dừng sớm:

```mermaid
flowchart TD
    I["dist[x] = 0, heap = {(0, x)}"] --> P{"heap rỗng?"}
    P -- "Có" --> NO(["Trả về -1"])
    P -- "Không" --> POP["Lấy (d, u) nhỏ nhất"]
    POP --> Y{"u == y?"}
    Y -- "Có" --> YES(["Trả về d"])
    Y -- "Không" --> ST{"d > dist[u]?"}
    ST -- "Có (mục cũ)" --> P
    ST -- "Không" --> R["Nới lỏng mọi cạnh (u, v, cost)<br/>nếu d + cost < dist[v] thì cập nhật, đẩy vào heap"] --> P
```

### Các bước giải

1. Hàm khởi tạo: tạo `n` danh sách rỗng, gọi `addEdge` cho từng cạnh.
2. `addEdge([a, b, cost])`: thêm `(b, cost)` vào `adj[a]`.
3. `shortestPath(node1, node2)`: Dijkstra từ `node1`; trả về `d` khi lấy `node2` ra khỏi heap, hoặc `-1` khi heap rỗng.

### Độ phức tạp

- **Thời gian:** `addEdge` O(1); `shortestPath` O((n + m) log m) với m là số cạnh hiện tại.
- **Bộ nhớ:** O(n + m) cho đồ thị, thêm O(n + m) trong lúc truy vấn.

### Sau bài này bạn nên biết

- Bài thiết kế thường xoay quanh **đánh đổi giữa chi phí cập nhật và chi phí truy vấn**; hãy nhìn ràng buộc số lần gọi để chọn.
- Dijkstra dừng sớm khi đích được lấy ra khỏi heap, không phải khi đích lần đầu được cập nhật.
- Floyd-Warshall cập nhật tăng dần khi thêm một cạnh là kỹ thuật đáng nhớ: chỉ cần xét các đường đi qua cạnh mới.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra một nguồn trên đồ thị có hướng, nền tảng của bài này.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): bài kinh điển cho Floyd-Warshall, hướng "tính trước mọi cặp".
- [1514. Path with Maximum Probability](#p1514): Dijkstra biến thể với phép nhân xác suất thay cho phép cộng.
- [2699. Modify Graph Edge Weights](#p2699): Dijkstra kết hợp sửa trọng số cạnh ngay trong lúc chạy.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2646"></a>2646. Minimize the Total Price of the Trips

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/) · [Lời giải 4 ngôn ngữ](../../hard/2646-minimize-the-total-price-of-the-trips/)

### Bài toán hỏi gì

Một cây có giá ở mỗi nút; mỗi chuyến đi trong danh sách đi theo con đường duy nhất giữa hai nút và trả giá của mọi nút trên đường. Trước khi đi, ta được chọn một tập nút để **giảm nửa giá**, với điều kiện không có hai nút được chọn nào nối trực tiếp với nhau. Tìm tổng chi phí nhỏ nhất của tất cả các chuyến.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập nút độc lập (2^n tập) và tính lại chi phí: không khả thi dù n chỉ 50.
- **Tách bài toán thành hai phần độc lập.** Việc giảm giá không làm thay đổi đường đi (trên cây đường đi là duy nhất). Vậy tổng chi phí là `Σ count[u] · price[u]`, với `count[u]` là số chuyến đi qua `u`. Phần 1: tính `count`. Phần 2: chọn tập nút giảm giá.
- **Phần 1:** với mỗi chuyến `(s, e)`, chạy DFS từ `s` để ghi cha của mọi nút, rồi đi ngược từ `e` về `s`, cộng 1 vào `count` của từng nút. n và số chuyến đều nhỏ nên O(n) mỗi chuyến là đủ.
- **Phần 2:** giờ mỗi nút có "trọng số" `w[u] = count[u] · price[u]`; chọn một tập độc lập để giảm nửa, tối đa hoá phần tiết kiệm. Đây chính là **House Robber trên cây**: mỗi nút có hai trạng thái.
  - `full[u]`: chi phí nhỏ nhất của cây con `u` khi `u` **giữ nguyên giá**: mỗi con tự chọn trạng thái tốt hơn.
  - `half[u]`: chi phí khi `u` **giảm nửa**: mọi con buộc phải giữ nguyên giá.
- Gộp từ lá lên gốc (thứ tự BFS đảo ngược) và lấy `min(full[root], half[root])`.

### Kiến thức cần có trước

- Duyệt cây (DFS/BFS) và tìm đường đi giữa hai nút trên cây bằng mảng cha.
- Quy hoạch động trên cây với hai trạng thái chọn/không chọn, như [337. House Robber III](13-cay-nhi-phan.md#p0337).
- Tính tuyến tính của tổng: tách chi phí theo từng nút.

### Ý tưởng và sơ đồ

Ví dụ: cây `0 - 1`, `1 - 2`, `1 - 3`, giá `[2, 2, 10, 6]`, chuyến `(0,3)`, `(2,1)`, `(2,3)`. Đếm được `count = [1, 3, 2, 2]`, trọng số `w = [2, 6, 20, 12]`.

```mermaid
flowchart TD
    N0["Nút 0 (gốc): w = 2<br/>full = 2 + min(22, 35) = 24<br/>half = 1 + 22 = 23"] --- N1["Nút 1: w = 6<br/>full = 6 + 10 + 6 = 22<br/>half = 3 + 20 + 12 = 35"]
    N1 --- N2["Nút 2: w = 20<br/>full = 20, half = 10"]
    N1 --- N3["Nút 3: w = 12<br/>full = 12, half = 6"]
```

Đáp án `min(24, 23) = 23` (giảm nửa nút 0, 2, 3).

Hai pha của lời giải:

```mermaid
flowchart LR
    T["Mỗi chuyến (s, e)"] --> D["DFS từ s ghi cha"]
    D --> W["Đi ngược từ e về s<br/>count[u] += 1"]
    W --> DP["Quy hoạch động trên cây<br/>full[p] += min(full[u], half[u])<br/>half[p] += full[u]"]
    DP --> R(["min(full[0], half[0])"])
```

### Các bước giải

1. Lập danh sách kề.
2. Với mỗi chuyến, DFS từ điểm đầu để ghi cha, rồi đi ngược từ điểm cuối và tăng `count` của các nút trên đường.
3. Lấy thứ tự BFS từ gốc 0 cùng mảng cha.
4. Khởi tạo `full[u] = count[u] · price[u]`, `half[u] = full[u] / 2`.
5. Duyệt thứ tự BFS ngược, gộp mỗi nút vào cha theo công thức trên.
6. Trả về `min(full[0], half[0])`.

### Độ phức tạp

- **Thời gian:** O(n · t) cho t chuyến tìm đường, cộng O(n) cho quy hoạch động.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi các "chuyến đi" không ảnh hưởng nhau, hãy **tách tổng theo từng phần tử** (mỗi nút được dùng bao nhiêu lần) để biến bài toán nhiều chuyến thành bài toán trọng số tĩnh.
- "Chọn tập nút không kề nhau trên cây" là quy hoạch động hai trạng thái, mở rộng trực tiếp của House Robber.
- Dùng thứ tự BFS đảo ngược thay cho đệ quy để tránh tràn ngăn xếp khi cây sâu.
- Với nhiều truy vấn đường đi hơn, có thể đếm `count` bằng LCA và hiệu trên cây thay vì DFS mỗi chuyến.

### Bài nâng cao gợi ý

- [337. House Robber III](13-cay-nhi-phan.md#p0337): quy hoạch động chọn/không chọn trên cây, đúng khuôn phần 2.
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968): quy hoạch động trên cây với nhiều trạng thái hơn.
- [2467. Most Profitable Path in a Tree](#p2467): cũng kết hợp tìm đường đi trên cây với tính chi phí theo nút.
- [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236): nền tảng để đếm số lần đi qua nút nhanh hơn bằng LCA.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Depth-First Search, Dynamic Programming, Graph Theory)
- [834. Sum of Distances in Tree](#p0834) (Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](13-cay-nhi-phan.md#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2127. Maximum Employees to Be Invited to a Meeting](#p2127) (Array, Depth-First Search, Dynamic Programming, Graph Theory)
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246) (Array, Depth-First Search, Graph Theory, Tree)

---

## <a id="p2658"></a>2658. Maximum Number of Fish in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2658-maximum-number-of-fish-in-a-grid/)

### Bài toán hỏi gì

Trên một lưới, ô có giá trị dương là ô nước chứa số cá tương ứng, ô 0 là đất. Người câu cá xuất phát từ một ô nước bất kỳ, đi qua các ô nước kề cạnh và bắt hết cá trên đường. Tìm số cá lớn nhất bắt được (0 nếu không có ô nước).

### Cách nghĩ

- **Đọc lại đề theo ngôn ngữ đồ thị:** mỗi ô nước là một đỉnh, hai ô nước kề cạnh nối với nhau. Người câu cá đi tự do trong một vùng nước liên thông, và có thể quay lại ô cũ, nên **bắt được toàn bộ cá của vùng đó**.
- Vậy câu hỏi thật sự là: *thành phần liên thông nào của các ô dương có tổng lớn nhất?* Đây chính là [200. Number of Islands](#p0200) nhưng thay vì đếm đảo, ta tính tổng trọng số mỗi đảo.
- **Kỹ thuật:** loang (flood fill) bằng DFS hoặc BFS. Mỗi ô được thăm đúng một lần, nên tổng chi phí tuyến tính theo số ô.
- **Chọn DFS lặp** (dùng ngăn xếp tự quản) để tránh tràn ngăn xếp đệ quy khi vùng nước lớn. Đánh dấu ô đã thăm **ngay khi đưa vào ngăn xếp** để một ô không bị đưa vào hai lần.
- Có thể dùng Union-Find cộng dồn tổng theo gốc, nhưng loang đơn giản hơn cho bài một lần truy vấn.

### Kiến thức cần có trước

- Duyệt lưới với bốn hướng di chuyển.
- DFS/BFS và mảng đánh dấu đã thăm.
- Khái niệm thành phần liên thông.

### Ý tưởng và sơ đồ

Ví dụ lưới:

```
0 2 1 0
4 0 0 3
1 0 0 4
0 3 2 0
```

Có bốn vùng nước: `{2, 1}` = 3, `{4, 1}` = 5, `{3, 4}` = 7, `{3, 2}` = 5. Đáp án 7.

```mermaid
flowchart LR
    V1["Vùng (0,1),(0,2)<br/>tổng 3"] --> M["best = max"]
    V2["Vùng (1,0),(2,0)<br/>tổng 5"] --> M
    V3["Vùng (1,3),(2,3)<br/>tổng 7"] --> M
    V4["Vùng (3,1),(3,2)<br/>tổng 5"] --> M
    M --> R(["7"])
```

Quy trình loang từ một ô:

```mermaid
flowchart TD
    S["Ô nước chưa thăm (sr, sc)<br/>đánh dấu, đẩy vào ngăn xếp"] --> P{"Ngăn xếp rỗng?"}
    P -- "Không" --> T["Lấy ô (r, c)<br/>total += grid[r][c]"]
    T --> N["Đẩy các ô kề là nước<br/>và chưa thăm (đánh dấu ngay)"]
    N --> P
    P -- "Rồi" --> U(["best = max(best, total)"])
```

### Các bước giải

1. Tạo mảng `seen` cùng cỡ lưới, `best = 0`.
2. Duyệt mọi ô; bỏ qua ô đất hoặc đã thăm.
3. Từ ô nước mới, DFS lặp: cộng số cá, đẩy các ô kề là nước chưa thăm.
4. Cập nhật `best` bằng tổng của vùng vừa loang.

### Độ phức tạp

- **Thời gian:** O(m·n): mỗi ô được đẩy và lấy ra tối đa một lần.
- **Bộ nhớ:** O(m·n) cho mảng đánh dấu và ngăn xếp.

### Sau bài này bạn nên biết

- "Đi tự do trong vùng liên thông" = "lấy được mọi thứ trong vùng": dịch đề sang thành phần liên thông.
- Mẫu loang có thể tính bất kỳ đại lượng cộng dồn nào của vùng: số ô, tổng, chu vi...
- Đánh dấu khi **đẩy vào**, không phải khi lấy ra, để tránh xử lý trùng.
- Nếu được phép sửa đầu vào, có thể đặt ô đã thăm về 0 thay cho mảng `seen`.

### Bài nâng cao gợi ý

- [200. Number of Islands](#p0200): bài gốc đếm thành phần liên thông trên lưới.
- [695. Max Area of Island](#p0695): gần như y hệt, tính diện tích lớn nhất thay vì tổng trọng số.
- [1020. Number of Enclaves](#p1020): loang từ biên để loại các vùng chạm mép.
- [827. Making A Large Island](#p0827): được lật một ô đất, cần gán nhãn từng vùng rồi ghép.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [200. Number of Islands](#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [695. Max Area of Island](#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [778. Swim in Rising Water](#p0778) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [827. Making A Large Island](#p0827) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Depth-First Search, Matrix, Union-Find)

---

## <a id="p2662"></a>2662. Minimum Cost of a Path With Special Roads

**Độ khó:** Trung bình · **Tag:** Array, Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/) · [Lời giải 4 ngôn ngữ](../../medium/2662-minimum-cost-of-a-path-with-special-roads/)

### Bài toán hỏi gì

Đi trên mặt phẳng lưới từ `start` tới `target`; đi bộ giữa hai điểm tốn khoảng cách Manhattan. Ngoài ra có một số đường đặc biệt một chiều, đi từ một điểm tới một điểm khác với giá cố định. Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Không thể dựng đồ thị trên mọi ô:** tọa độ tới 10⁵, lưới có tới 10¹⁰ ô.
- **Câu hỏi then chốt:** *những điểm nào thật sự đáng quan tâm?* Đi bộ giữa hai điểm luôn tốn đúng khoảng cách Manhattan, không có đường tắt nào ngoài đường đặc biệt. Vậy một hành trình tối ưu chỉ là: đi bộ → dùng đường đặc biệt → đi bộ → ... → đi bộ tới đích. Các điểm "dừng" quan trọng là `start` và **điểm cuối** của mỗi đường đặc biệt.
- Từ một điểm dừng `u`, có hai lựa chọn: đi bộ thẳng tới đích (`|u - target|`), hoặc đi bộ tới **điểm đầu** của đường `j` rồi đi đường đó, đến điểm cuối của `j`.
- Đây là bài đường đi ngắn nhất với trọng số không âm → **Dijkstra**. Đồ thị có tối đa 201 đỉnh và gần như đầy đủ cạnh (mọi đỉnh nối tới mọi đường), nên dùng Dijkstra **dạng mảng O(V²)** là vừa khít, khỏi cần heap.
- Không cần coi `target` là một đỉnh riêng: mỗi khi chốt một đỉnh `u`, cập nhật đáp án bằng `dist[u] + |u - target|`.
- Lưu ý: đường đặc biệt có thể đắt hơn đi bộ; Dijkstra tự loại những lựa chọn đó.

### Kiến thức cần có trước

- Khoảng cách Manhattan.
- Thuật toán Dijkstra và lý do nó cần trọng số không âm.
- Kỹ thuật **nén đồ thị về các điểm quan trọng** (key points).

### Ý tưởng và sơ đồ

Ví dụ `start = (1,1)`, `target = (4,5)`, đường A: `(1,2) → (3,3)` giá 2, đường B: `(3,4) → (4,5)` giá 1.

```mermaid
flowchart LR
    S["start (1,1)"] -- "đi bộ 1 + đường A 2 = 3" --> A["cuối A (3,3)"]
    A -- "đi bộ 1 + đường B 1 = 2" --> B["cuối B (4,5)"]
    B -- "đi bộ 0" --> T(["target: tổng 5"])
    S -- "đi bộ thẳng 7" --> T
```

Tổng nhỏ nhất là 5, rẻ hơn đi bộ thẳng (7).

```mermaid
flowchart TD
    I["dist[start] = 0, các đỉnh khác = vô cùng"] --> P["Chọn đỉnh chưa chốt u có dist nhỏ nhất"]
    P --> F["Chốt u; best = min(best, dist[u] + Manhattan(u, target))"]
    F --> R["Với mỗi đường j: dist[u] + Manhattan(u, đầu j) + cost j<br/>có thể giảm dist[cuối j]"]
    R --> Q{"Còn đỉnh chưa chốt?"}
    Q -- "Còn" --> P
    Q -- "Hết" --> O(["Trả về best"])
```

### Các bước giải

1. Đỉnh 0 là `start`, đỉnh `j + 1` là điểm cuối của đường `j`.
2. `best` khởi tạo bằng khoảng cách đi bộ thẳng từ `start` tới `target`.
3. Lặp: chọn đỉnh chưa chốt `u` có `dist` nhỏ nhất, chốt nó, cập nhật `best`.
4. Nới lỏng: với mỗi đường `j`, thử `dist[u] + |u - đầu_j| + cost_j` cho `dist[j + 1]`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(k²) với k là số đường đặc biệt: k + 1 lần chọn đỉnh, mỗi lần duyệt O(k).
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Khi không gian trạng thái khổng lồ nhưng chỉ vài điểm "đáng quan tâm", hãy dựng đồ thị chỉ trên các điểm đó.
- Với đồ thị dày (E ≈ V²), Dijkstra dạng mảng O(V²) đơn giản và không chậm hơn bản dùng heap.
- Cạnh có thể tính "tại chỗ" khi cần, không phải lưu danh sách kề.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản trên đồ thị cho sẵn.
- [1584. Min Cost to Connect All Points](#p1584): đồ thị đầy đủ với trọng số Manhattan, dùng Prim dạng mảng O(V²).
- [1631. Path With Minimum Effort](#p1631): biến thể Dijkstra trên lưới với hàm chi phí khác.
- [787. Cheapest Flights Within K Stops](#p0787): đường đi rẻ nhất có thêm ràng buộc số chặng.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [3112. Minimum Time to Visit Disappearing Nodes](#p3112) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2685"></a>2685. Count the Number of Complete Components

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-complete-components/) · [Lời giải 4 ngôn ngữ](../../medium/2685-count-the-number-of-complete-components/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng `n` đỉnh, không có cạnh lặp. Hãy đếm số thành phần liên thông **đầy đủ**, tức là trong thành phần đó mọi cặp đỉnh đều nối trực tiếp với nhau bằng một cạnh.

### Cách nghĩ

- **Ngây thơ:** tìm từng thành phần, rồi kiểm tra mọi cặp đỉnh trong đó có cạnh hay không. Với thành phần `v` đỉnh, việc kiểm tra cặp tốn O(v²) và cần ma trận kề hoặc tập cạnh để tra.
- **Câu hỏi then chốt:** có cách nào biết "đủ mọi cặp" mà không kiểm tra từng cặp? Có: **đếm số cạnh**.
- Một đồ thị đơn `v` đỉnh có **tối đa** `v(v - 1) / 2` cạnh, và chỉ đạt đúng con số đó khi mọi cặp đều có cạnh (vì không có cạnh lặp). Vậy thành phần đầy đủ khi và chỉ khi `số cạnh = v(v - 1) / 2`.
- Bài toán quy về: với mỗi thành phần, đếm số đỉnh và số cạnh. **Union-Find** làm việc này gọn: gộp hai đầu mỗi cạnh, rồi cộng đỉnh và cạnh vào gốc của chúng. DFS/BFS cũng làm được tương tự.

### Kiến thức cần có trước

- Thành phần liên thông và cách tìm bằng DFS, BFS hoặc Union-Find.
- Union-Find với nén đường đi.
- Số cặp không thứ tự từ `v` phần tử: `v(v - 1) / 2`.

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, cạnh `[[0,1],[0,2],[1,2],[3,4]]`:

```mermaid
flowchart TD
    A["Thành phần {0, 1, 2}<br/>v = 3, số cạnh = 3<br/>cần 3·2/2 = 3"] --> OK1(["Đầy đủ"])
    B["Thành phần {3, 4}<br/>v = 2, số cạnh = 1<br/>cần 2·1/2 = 1"] --> OK2(["Đầy đủ"])
    C["Thành phần {5}<br/>v = 1, số cạnh = 0<br/>cần 0"] --> OK3(["Đầy đủ"])
    OK1 --> R(["Đáp án 3"])
    OK2 --> R
    OK3 --> R
```

Nếu thêm cạnh `[3,5]`, thành phần `{3, 4, 5}` có 2 cạnh nhưng cần 3, nên không đầy đủ (thiếu cạnh 4-5). Quy trình chung:

```mermaid
flowchart LR
    U["Union hai đầu<br/>của mọi cạnh"] --> V["Đếm đỉnh theo gốc"]
    V --> E["Đếm cạnh theo gốc<br/>của một đầu mút"]
    E --> Q{"cạnh = v(v-1)/2?"}
    Q -- "Có" --> C["Đếm thành phần"]
    Q -- "Không" --> S["Bỏ qua"]
```

### Các bước giải

1. Khởi tạo Union-Find với `n` đỉnh; gộp hai đầu mút của mỗi cạnh.
2. Với mỗi đỉnh, tăng `vertices[find(v)]`.
3. Với mỗi cạnh `(a, b)`, tăng `edges[find(a)]` (hai đầu đã cùng gốc).
4. Đếm các gốc có `vertices > 0` và `edges == vertices · (vertices - 1) / 2`.

### Độ phức tạp

- **Thời gian:** O((n + e) · α(n)), gần như tuyến tính.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Thay vì kiểm tra một tính chất trên **mọi cặp**, hãy tìm một **đại lượng đếm** tương đương (ở đây: số cạnh so với số cạnh tối đa).
- Union-Find không chỉ trả lời "cùng nhóm không?" mà còn gom được thống kê theo nhóm (kích thước, số cạnh, tổng trọng số).
- Lập luận "đạt cực đại thì phải đầy đủ" chỉ đúng khi **không có cạnh lặp**; đề đảm bảo điều này.
- Đỉnh cô lập là một thành phần đầy đủ (0 cạnh, cần 0 cạnh).

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông cơ bản, luyện Union-Find và DFS.
- [1971. Find if Path Exists in Graph](#p1971): kiểm tra hai đỉnh có cùng thành phần.
- [2316. Count Unreachable Pairs of Nodes in an Undirected Graph](#p2316): dùng kích thước thành phần để đếm cặp, cùng kiểu thống kê theo nhóm.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p2699"></a>2699. Modify Graph Edge Weights

**Độ khó:** Khó · **Tag:** Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/modify-graph-edge-weights/) · [Lời giải 4 ngôn ngữ](../../hard/2699-modify-graph-edge-weights/)

### Bài toán hỏi gì

Một đồ thị vô hướng, liên thông có một số cạnh đã biết trọng số dương và một số cạnh mang trọng số `-1` mà ta được tự chọn (số nguyên dương, tối đa `2 * 10^9`). Hãy chọn trọng số cho các cạnh tự do sao cho đường đi ngắn nhất từ `source` tới `destination` đúng bằng `target`; trả về danh sách cạnh sau khi gán, hoặc mảng rỗng nếu không thể.

### Cách nghĩ

- **Hai thái cực:**
  - Gán mọi cạnh tự do bằng 1: khoảng cách **nhỏ nhất có thể**. Nếu vẫn lớn hơn `target` thì vô vọng.
  - Gán mọi cạnh tự do thật lớn (coi như bỏ đi): khoảng cách **lớn nhất có thể**. Nếu chỉ các cạnh cố định đã cho khoảng cách nhỏ hơn `target` thì cũng vô vọng.
  - Nằm giữa hai thái cực thì luôn có nghiệm, vì tăng dần trọng số từng cạnh một làm khoảng cách tăng dần từng chút.
- **Cách thử từng cạnh:** lần lượt đặt mỗi cạnh tự do bằng 1, chạy Dijkstra, đến khi khoảng cách ≤ `target` thì bù phần thiếu vào cạnh đó. Đúng, nhưng phải chạy Dijkstra tới m lần.
- **Câu hỏi then chốt:** có thể quyết định trọng số của từng cạnh tự do **ngay trong lúc chạy Dijkstra** không? Lần chạy thứ nhất (mọi cạnh tự do = 1) cho ta `first[v]`, khoảng cách "tối thiểu" tới từng đỉnh, và độ chùng `diff = target - first[destination]`. Ta muốn mỗi đỉnh `v` trên đường ngắn nhất cũ bị "kéo dài" tới `first[v] + diff`.
- Ở lần chạy thứ hai, khi lấy đỉnh `u` (khoảng cách chốt `d`) ra khỏi heap và gặp cạnh tự do `u - v`, đặt trọng số `max(1, first[v] + diff - d)`. Trọng số được chốt **trước khi** cạnh được dùng, nên lần chạy thứ hai chính là Dijkstra trên đồ thị cuối cùng, và `second[destination]` là khoảng cách thật. Nếu nó khác `target`, nghĩa là các cạnh cố định đã tạo đường tắt ngắn hơn: trả về rỗng.

### Kiến thức cần có trước

- Thuật toán Dijkstra với heap nhỏ nhất và kỹ thuật bỏ qua mục cũ (`d > dist[u]`).
- Danh sách kề lưu kèm **chỉ số cạnh**, để sửa trọng số tại chỗ.
- Tư duy "cận dưới / cận trên" để quyết định có nghiệm hay không.

### Ý tưởng và sơ đồ

Luồng tổng thể gồm hai lượt Dijkstra và hai lần kiểm tra:

```mermaid
flowchart TD
    A["Lượt 1: Dijkstra, cạnh -1 coi là 1<br/>ra first[v]"] --> B{"first[dst] > target?"}
    B -- "Có" --> X1(["Trả về []"])
    B -- "Không" --> C["diff = target - first[dst]"]
    C --> D["Lượt 2: Dijkstra, gặp cạnh tự do u - v<br/>đặt w = max(1, first[v] + diff - d)"]
    D --> E{"second[dst] == target?"}
    E -- "Không" --> X2(["Trả về []"])
    E -- "Có" --> F["Cạnh -1 còn lại gán 1"] --> G(["Trả về các cạnh"])
```

Ví dụ nhỏ: đường `0 - 1 - 2` với cả hai cạnh tự do, `target = 5`. Lượt 1 cho `first = [0, 1, 2]`, `diff = 3`.

```mermaid
flowchart LR
    S["Lấy 0, d = 0"] --> E1["Cạnh 0-1: w = first[1] + 3 - 0 = 4<br/>dist[1] = 4"]
    E1 --> T["Lấy 1, d = 4"] --> E2["Cạnh 1-2: w = first[2] + 3 - 4 = 1<br/>dist[2] = 5"]
    E2 --> R(["dist[2] = 5 = target"])
```

Toàn bộ độ chùng được dồn vào cạnh tự do đầu tiên trên đường; các cạnh sau giữ trọng số 1 vì đỉnh của chúng đã "đủ xa".

### Các bước giải

1. Dựng danh sách kề, mỗi phần tử là `(đỉnh kề, chỉ số cạnh)`.
2. Dijkstra lượt 1 với cạnh `-1` có trọng số 1, được `first`. Nếu `first[destination] > target`, trả về `[]`.
3. Tính `diff = target - first[destination]`.
4. Dijkstra lượt 2: khi duyệt cạnh tự do từ `u` (khoảng cách `d`) sang `v`, nếu `first[v] + diff - d > 1` thì ghi trọng số đó vào cạnh, ngược lại dùng 1.
5. Nếu khoảng cách mới tới `destination` khác `target`, trả về `[]`.
6. Gán 1 cho mọi cạnh còn `-1` rồi trả về danh sách cạnh.

### Độ phức tạp

- **Thời gian:** O((n + m) log n) cho hai lượt Dijkstra.
- **Bộ nhớ:** O(n + m) cho đồ thị, mảng khoảng cách và heap.

### Sau bài này bạn nên biết

- Khi được tự chọn tham số, hãy xét **hai thái cực** trước để biết nghiệm có tồn tại không.
- Có thể **sửa đồ thị ngay trong Dijkstra**, miễn là trọng số của một cạnh được chốt trước lần đầu nó được dùng để nới lỏng.
- Khoảng cách có thể vượt giới hạn `int` (trọng số tới 2 · 10^9 cộng dồn), nên dùng `long` trong C# và cẩn thận với kiểu số ở các ngôn ngữ khác.
- Đồ thị vô hướng: mỗi cạnh xuất hiện hai lần trong danh sách kề nhưng là **một** đối tượng; lưu chỉ số cạnh để hai chiều cùng thấy trọng số mới.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản, nên làm trước để quen khung code.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kèm đếm số đường ngắn nhất.
- [787. Cheapest Flights Within K Stops](#p0787): đường đi rẻ nhất có thêm ràng buộc số chặng.
- [2045. Second Minimum Time to Reach Destination](#p2045): biến thể tìm đường ngắn thứ hai, cũng phải giữ nhiều thông tin hơn cho mỗi đỉnh.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2713"></a>2713. Maximum Strictly Increasing Cells in a Matrix

**Độ khó:** Khó · **Tag:** Array, Hash Table, Binary Search, Dynamic Programming, Memoization, Sorting, Matrix, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../hard/2713-maximum-strictly-increasing-cells-in-a-matrix/)

### Bài toán hỏi gì

Cho một ma trận số nguyên. Từ một ô bất kỳ, ta được nhảy tới bất kỳ ô nào **cùng hàng hoặc cùng cột** có giá trị **lớn hơn hẳn**. Hãy tìm số ô nhiều nhất mà một đường đi có thể ghé qua.

### Cách nghĩ

- **Ngây thơ:** coi mỗi ô là một đỉnh, nối tới mọi ô lớn hơn cùng hàng/cột, rồi tìm đường dài nhất trên đồ thị có hướng không chu trình bằng DFS + ghi nhớ. Mỗi ô có tới `m + n` cạnh, tổng số cạnh O(m · n · (m + n)), với ma trận lớn (m · n tới 10^5) là quá chậm.
- **Quan sát 1:** đường đi luôn đi theo giá trị tăng dần, nên nếu **xử lý các ô theo thứ tự giá trị tăng dần**, khi tới một ô thì mọi ô có thể đứng trước nó đã được tính.
- **Quan sát 2:** ô `(r, c)` có thể nối tiếp từ **bất kỳ** ô nhỏ hơn nào trong hàng `r` hoặc cột `c`. Ta không cần biết đó là ô nào, chỉ cần biết **đường dài nhất kết thúc trong hàng `r`** và **trong cột `c`** cho tới lúc này. Vậy chỉ giữ hai mảng `rowBest` và `colBest`, và `dp(r, c) = max(rowBest[r], colBest[c]) + 1`.
- **Bẫy:** các ô **bằng giá trị** không được nối với nhau (cần lớn hơn hẳn). Nếu cập nhật `rowBest` ngay sau khi tính một ô, ô bằng giá trị cùng hàng tính sau sẽ "ăn gian". Vì vậy tính xong **cả nhóm** giá trị bằng nhau trước, rồi mới ghi vào hai mảng.

### Kiến thức cần có trước

- Quy hoạch động theo thứ tự tô-pô: sắp xếp để đảm bảo các trạng thái phụ thuộc được tính trước.
- Dãy con tăng dài nhất, xem [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300).
- Gom nhóm phần tử theo giá trị (sắp xếp hoặc bảng băm).

### Ý tưởng và sơ đồ

Ví dụ `mat = [[3, 1, 6], [-9, 5, 7]]`. Xử lý theo giá trị tăng dần:

```mermaid
flowchart LR
    A["-9 tại (1,0)<br/>max(0,0)+1 = 1"] --> B["1 tại (0,1)<br/>max(0,0)+1 = 1"]
    B --> C["3 tại (0,0)<br/>max(row0=1, col0=1)+1 = 2"]
    C --> D["5 tại (1,1)<br/>max(row1=1, col1=1)+1 = 2"]
    D --> E["6 tại (0,2)<br/>max(row0=2, col2=0)+1 = 3"]
    E --> F["7 tại (1,2)<br/>max(row1=2, col2=3)+1 = 4"]
    F --> R(["Đáp án 4"])
```

Một đường đi đạt 4 ô: `1 → 3 → 6 → 7` (hai bước trong hàng 0, rồi xuống cùng cột 2).

Xử lý nhóm giá trị bằng nhau:

```mermaid
flowchart TD
    G["Lấy nhóm các ô có cùng giá trị v"] --> L["Tính len cho mọi ô trong nhóm<br/>dựa trên rowBest, colBest cũ"]
    L --> U["Sau đó mới cập nhật<br/>rowBest[r], colBest[c], đáp án"]
    U --> N{"Còn nhóm lớn hơn?"}
    N -- "Có" --> G
    N -- "Không" --> R(["Trả về đáp án"])
```

### Các bước giải

1. Gom các ô theo giá trị và duyệt các giá trị theo thứ tự tăng dần.
2. Với mỗi nhóm, tính `len = max(rowBest[r], colBest[c]) + 1` cho từng ô, lưu tạm.
3. Sau khi tính xong cả nhóm, cập nhật `rowBest[r]`, `colBest[c]` và đáp án bằng các giá trị đã lưu.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(m·n·log(m·n)) cho việc sắp xếp; phần còn lại tuyến tính.
- **Bộ nhớ:** O(m·n) cho danh sách ô, cộng O(m + n) cho hai mảng.

### Sau bài này bạn nên biết

- "Nhảy tới bất kỳ ô nào trong hàng/cột" gợi ý **nén trạng thái theo hàng và cột**: chỉ cần giá trị tốt nhất mỗi hàng, mỗi cột.
- Sắp xếp theo giá trị là cách tạo thứ tự tô-pô tự nhiên cho các đường đi tăng nghiêm ngặt.
- Với điều kiện "lớn hơn hẳn", luôn xử lý **cả nhóm bằng nhau** trước khi cập nhật, đây là lỗi rất hay gặp.

### Bài nâng cao gợi ý

- [329. Longest Increasing Path in a Matrix](#p0329): chỉ được đi sang ô kề, giải bằng DFS + ghi nhớ.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bản một chiều của "đường đi tăng dài nhất".
- [1632. Rank Transform of a Matrix](#p1632): cũng xử lý theo giá trị tăng dần với hàng/cột, nhóm bằng nhau phải gộp bằng Union-Find.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [2008. Maximum Earnings From Taxi](10-quy-hoach-dong.md#p2008) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Dynamic Programming, Ordered Set, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Hash Table, Ordered Set, Sorting)
- [2501. Longest Square Streak in an Array](01-mang-va-bang-bam.md#p2501) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [2830. Maximize the Profit as the Salesman](10-quy-hoach-dong.md#p2830) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)

---

## <a id="p2791"></a>2791. Count Paths That Can Form a Palindrome in a Tree

**Độ khó:** Khó · **Tag:** Hash Table, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2791-count-paths-that-can-form-a-palindrome-in-a-tree/)

### Bài toán hỏi gì

Một cây gốc 0 cho bằng mảng cha; cạnh từ mỗi đỉnh lên cha mang một chữ cái thường. Đếm số cặp đỉnh khác nhau `u < v` sao cho các chữ trên đường đi giữa chúng **sắp lại được** thành một palindrome.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp đỉnh, đi đường giữa chúng và đếm chữ, O(n²) cặp nhân độ dài đường: quá chậm với n = 10^5.
- **Bước 1, chỉ cần chẵn lẻ:** một nhóm chữ sắp được thành palindrome khi và chỉ khi **nhiều nhất một chữ** xuất hiện số lần lẻ. Vậy chỉ cần biết tính chẵn lẻ của 26 chữ: một **mặt nạ bit** 26 bit.
- **Bước 2, mặt nạ gốc đến đỉnh:** đặt `mask[v]` là mặt nạ của đường từ gốc tới `v`. Đường `u .. v` bằng đường gốc→u cộng đường gốc→v, trong đó đoạn chung phía trên tổ tiên chung thấp nhất bị tính **hai lần**. Tính hai lần không đổi chẵn lẻ, nên mặt nạ của đường `u..v` đúng bằng `mask[u] XOR mask[v]`. Không cần tìm tổ tiên chung!
- **Bước 3, đếm cặp:** cặp tốt khi `mask[u] XOR mask[v]` có nhiều nhất một bit 1, tức `mask[u] == mask[v]` hoặc chúng khác nhau đúng một bit. Đây là bài đếm cặp quen thuộc với bảng băm: duyệt các mặt nạ, với mỗi `m` cộng số mặt nạ trước đó bằng `m` và bằng `m XOR (1 << b)` với 26 giá trị `b`.

### Kiến thức cần có trước

- Mặt nạ bit và phép XOR như "bật/tắt chẵn lẻ".
- Duyệt cây từ mảng cha (BFS hoặc DFS) để tính giá trị từ gốc xuống.
- Đếm cặp bằng bảng băm, giống mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Ý tưởng tương tự trên chuỗi: mặt nạ tiền tố ở [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915).

### Ý tưởng và sơ đồ

Vì sao chỉ cần XOR hai mặt nạ gốc:

```mermaid
flowchart TD
    R["Gốc 0"] --> L["Tổ tiên chung thấp nhất"]
    L --> U["u"]
    L --> V["v"]
    N1["mask[u] = đoạn chung XOR đoạn L→u"] --> X["mask[u] XOR mask[v]"]
    N2["mask[v] = đoạn chung XOR đoạn L→v"] --> X
    X --> Y(["= đoạn L→u XOR đoạn L→v<br/>đoạn chung tự triệt tiêu"])
```

Ví dụ cây `parent = [-1, 0, 0, 1, 1, 2]`, `s = "acaabc"`: các cạnh lên cha của đỉnh 1..5 mang chữ `c, a, a, b, c`.

```mermaid
flowchart TD
    N0["0: mask = {}"] -- "c" --> N1["1: {c}"]
    N0 -- "a" --> N2["2: {a}"]
    N1 -- "a" --> N3["3: {a, c}"]
    N1 -- "b" --> N4["4: {b, c}"]
    N2 -- "c" --> N5["5: {a, c}"]
```

Cặp `(3, 5)` có cùng mặt nạ `{a, c}`, XOR rỗng: đường `a, c, a, c` sắp thành `acca`. Cặp `(0, 1)` khác nhau một bit: đường chỉ có `c`. Đếm hết được 8 cặp.

### Các bước giải

1. Dựng danh sách con từ `parent`; BFS từ gốc, tính `mask[v] = mask[parent[v]] XOR (1 << (s[v] - 'a'))`.
2. Tạo bảng băm `count` từ mặt nạ đến số đỉnh đã gặp.
3. Với mỗi mặt nạ `m`: cộng `count[m]` và `count[m XOR (1 << b)]` với `b = 0..25`; rồi tăng `count[m]`.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(26 · n).
- **Bộ nhớ:** O(n) cho mặt nạ, danh sách con và bảng băm.

### Sau bài này bạn nên biết

- "Sắp lại thành palindrome" nghĩa là **nhiều nhất một ký tự lẻ**: luôn nghĩ tới mặt nạ chẵn lẻ.
- Trên cây, đại lượng **khả nghịch** theo XOR (hoặc cộng) từ gốc cho phép tính đường giữa hai đỉnh mà không cần tổ tiên chung.
- Đếm cặp "khác nhau tối đa một bit" bằng cách thử 26 lần lật bit, thay vì so từng cặp.
- Đáp án có thể vượt `int` (cỡ n²/2), dùng `long`.
- Mảng cha không bảo đảm `parent[i] < i`, nên phải duyệt từ gốc (BFS) thay vì tính theo thứ tự chỉ số.

### Bài nâng cao gợi ý

- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): cùng mẹo "mặt nạ bằng nhau hoặc khác một bit", trên tiền tố chuỗi.
- [1457. Pseudo-Palindromic Paths in a Binary Tree](13-cay-nhi-phan.md#p1457): mặt nạ chẵn lẻ trên đường từ gốc tới lá.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): mặt nạ chẵn lẻ của nguyên âm kèm bảng băm vị trí đầu tiên.
- [2421. Number of Good Paths](#p2421): đếm cặp đỉnh thỏa điều kiện đường đi trên cây, giải bằng DSU.

### Bài liên quan (cùng tag)

- [508. Most Frequent Subtree Sum](13-cay-nhi-phan.md#p0508) (Depth-First Search, Hash Table, Tree)
- [652. Find Duplicate Subtrees](13-cay-nhi-phan.md#p0652) (Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653) (Depth-First Search, Hash Table, Tree)
- [690. Employee Importance](#p0690) (Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](13-cay-nhi-phan.md#p0863) (Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](13-cay-nhi-phan.md#p0865) (Depth-First Search, Hash Table, Tree)

---

## <a id="p2846"></a>2846. Minimum Edge Weight Equilibrium Queries in a Tree

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2846-minimum-edge-weight-equilibrium-queries-in-a-tree/)

### Bài toán hỏi gì

Cho một cây có trọng số cạnh từ 1 đến 26. Với mỗi truy vấn `(a, b)`, cần biết phải đổi trọng số ít nhất bao nhiêu cạnh trên đường đi từ `a` đến `b` để mọi cạnh trên đường đó có cùng trọng số. Các truy vấn độc lập với nhau.

### Cách nghĩ

- **Bước 1, quy về đếm:** trên một đường đi gồm `L` cạnh, cách tốt nhất là giữ nguyên trọng số xuất hiện nhiều nhất và đổi mọi cạnh còn lại. Đáp án là `L - (số lần xuất hiện nhiều nhất của một trọng số)`. Vậy với mỗi truy vấn ta cần **bảng tần suất 26 trọng số** trên đường đi.
- **Ngây thơ:** với mỗi truy vấn, đi theo đường từ `a` đến `b` và đếm. Mỗi truy vấn tốn O(n), tổng O(n·q) cỡ 2·10⁸, quá chậm.
- **Câu hỏi mở khóa:** có thể biểu diễn "đếm trên đường đi" như hiệu của các tổng tiền tố không? Trên mảng thì có; trên cây, "tiền tố" của nút `v` là **đường từ gốc đến `v`**.
- Đặt `cnt[v][w]` = số cạnh trọng số `w` trên đường gốc → `v`. Đường `a → b` đi lên từ `a` đến tổ tiên chung thấp nhất `c = LCA(a, b)` rồi đi xuống `b`. Phần từ gốc đến `c` bị tính hai lần trong `cnt[a] + cnt[b]`, nên số cạnh trọng số `w` trên đường là `cnt[a][w] + cnt[b][w] - 2·cnt[c][w]`. Độ dài cũng vậy: `depth[a] + depth[b] - 2·depth[c]`.
- Việc còn lại là tìm LCA nhanh: **nhảy nhị phân** (binary lifting), mỗi truy vấn O(log n).
- Nhờ trọng số chỉ có 26 giá trị, mỗi nút lưu được cả mảng 26 ô; đây là chi tiết đề cho để mở đường cho lời giải.

### Kiến thức cần có trước

- Duyệt cây bằng DFS (nên viết dạng lặp để tránh tràn ngăn xếp với `n` tới 10⁴).
- Tổng tiền tố và ý tưởng "đếm trên đoạn = hiệu hai tiền tố", như [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- LCA, như [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236), và nhảy nhị phân, như [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483).

### Ý tưởng và sơ đồ

Phân rã đường đi qua LCA:

```mermaid
flowchart TD
    R["Gốc 0"] --> C["c = LCA(a, b)"]
    C --> A["a"]
    C --> B["b"]
    N1["cnt[a] = gốc → a"] -.-> F["đường a → b<br/>= cnt[a] + cnt[b] - 2·cnt[c]"]
    N2["cnt[b] = gốc → b"] -.-> F
    N3["cnt[c] bị đếm hai lần"] -.-> F
```

Ví dụ cây dạng chuỗi `0 -1- 1 -1- 2 -1- 3 -2- 4 -2- 5 -2- 6` (số giữa là trọng số), truy vấn `(2, 6)`:

```mermaid
flowchart LR
    Q["Truy vấn (2, 6)"] --> L["LCA = 2<br/>độ dài = 6 - 2 = 4"]
    L --> W["Tần suất trên đường:<br/>trọng số 1: 1 cạnh, trọng số 2: 3 cạnh"]
    W --> R(["4 - 3 = 1 thao tác"])
```

Tìm LCA bằng nhảy nhị phân: đưa nút sâu hơn lên cùng độ sâu bằng các bước nhảy `2^j` theo bit của hiệu độ sâu; nếu trùng thì xong, nếu không thì nhảy cả hai lên với `j` giảm dần miễn là tổ tiên còn khác nhau; cuối cùng cha của chúng là LCA.

### Các bước giải

1. Dựng danh sách kề. DFS lặp từ gốc 0, gán `depth`, cha `up[0]` và hàng `cnt` (con chép hàng của cha rồi cộng 1 vào trọng số cạnh nối).
2. Dựng bảng nhảy `up[j][v] = up[j-1][up[j-1][v]]`.
3. Với mỗi truy vấn: tìm `c = LCA(a, b)`, tính độ dài đường đi.
4. Lấy `max` theo 26 trọng số của `cnt[a][w] + cnt[b][w] - 2·cnt[c][w]`; đáp án là độ dài trừ đi giá trị đó.

### Độ phức tạp

- **Thời gian:** O((n + q)·(26 + log n)).
- **Bộ nhớ:** O(n·(26 + log n)) cho bảng đếm và bảng nhảy.

### Sau bài này bạn nên biết

- **Tiền tố trên cây** = thông tin trên đường gốc → nút; mọi đại lượng cộng được trên đường `a → b` đều tính bằng `f(a) + f(b) - 2·f(LCA)` (cạnh) hoặc trừ thêm `f(parent(LCA))` (nút).
- Nhảy nhị phân là công cụ chuẩn cho LCA và "tổ tiên thứ k", tiền xử lý O(n log n), truy vấn O(log n).
- Khi miền giá trị nhỏ (26 trọng số), lưu cả vectơ tần suất ở mỗi nút là cách đơn giản và đủ nhanh.
- Ghi nhớ: "làm mọi phần tử bằng nhau với ít thay đổi nhất" = tổng số trừ tần suất lớn nhất.

### Bài nâng cao gợi ý

- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): luyện riêng kỹ thuật nhảy nhị phân.
- [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236): LCA cơ bản bằng đệ quy.
- [2836. Maximize Value of Function in a Ball Passing Game](10-quy-hoach-dong.md#p2836): nhảy nhị phân kèm tổng trên đường đi, trên đồ thị hàm.

### Bài liên quan (cùng tag)

- [2920. Maximum Points After Collecting Coins From All Nodes](#p2920) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](13-cay-nhi-phan.md#p3553) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3575. Maximum Good Subtree Score](13-cay-nhi-phan.md#p3575) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3585. Find Weighted Median Node in Tree](13-cay-nhi-phan.md#p3585) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483) (Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2858"></a>2858. Minimum Edge Reversals So Every Node Is Reachable

**Độ khó:** Khó · **Tag:** Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/) · [Lời giải 4 ngôn ngữ](../../hard/2858-minimum-edge-reversals-so-every-node-is-reachable/)

### Bài toán hỏi gì

Cho một đồ thị có hướng, nếu bỏ chiều đi thì nó là một cây `n` đỉnh. Với **từng** đỉnh `i`, hãy tính số cạnh ít nhất cần đảo chiều để từ `i` đi theo chiều cạnh tới được mọi đỉnh khác.

### Cách nghĩ

- **Với một đỉnh gốc cố định:** để từ gốc `r` đi được tới mọi đỉnh trên cây, mỗi cạnh phải hướng **ra xa** `r`. Vậy chi phí của `r` là số cạnh đang hướng **về phía** `r`. Một lần DFS/BFS từ `r` tính được trong O(n).
- **Ngây thơ:** làm vậy cho cả `n` gốc, O(n²), quá chậm với n đến 10⁵.
- **Câu hỏi then chốt:** khi chuyển gốc từ `u` sang đỉnh kề `v`, cái gì thay đổi? Mọi cạnh khác vẫn nằm cùng phía như cũ so với gốc mới, chỉ có **cạnh `u - v`** đổi vai.
  - Nếu cạnh gốc là `u -> v`: với gốc `u` nó miễn phí, với gốc `v` nó phải đảo. Chi phí tăng 1.
  - Nếu cạnh gốc là `v -> u`: với gốc `u` nó phải đảo, với gốc `v` nó miễn phí. Chi phí giảm 1.
- Đây chính là kỹ thuật **đổi gốc (rerooting DP)**: tính đáp án cho một gốc, rồi lan truyền sang các đỉnh kề với chi phí O(1) mỗi cạnh.
- Mẹo cài đặt: lưu mỗi cạnh hai lần, `u -> v` trọng số 0 và `v -> u` trọng số 1. Khi đó chi phí của gốc là tổng trọng số các cạnh cây đi ra từ gốc.

### Kiến thức cần có trước

- Duyệt cây bằng BFS/DFS, mảng cha.
- Danh sách kề có trọng số.
- Ý tưởng DP trên cây: kết quả của nút suy ra từ nút kề.

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, cạnh `2 -> 0`, `2 -> 1`, `1 -> 3`. Gốc 0: cạnh `2 -> 0` hướng về 0 nên phải đảo, các cạnh còn lại đã hướng ra xa, chi phí 1.

```mermaid
flowchart TD
    N2["2"] --> N0["0"]
    N2 --> N1["1"]
    N1 --> N3["3"]
```

Lan truyền từ gốc 0 (đáp án `[1, 1, 0, 2]`):

```mermaid
flowchart LR
    R0["ans[0] = 1"] -- "cạnh 2 -> 0 hướng về 0<br/>sang 2: giảm 1" --> R2["ans[2] = 0"]
    R2 -- "cạnh 2 -> 1 hướng ra<br/>sang 1: tăng 1" --> R1["ans[1] = 1"]
    R1 -- "cạnh 1 -> 3 hướng ra<br/>sang 3: tăng 1" --> R3["ans[3] = 2"]
```

Quy tắc chuyển gốc tổng quát:

```mermaid
flowchart TD
    A["Đang có ans[u], đi sang con v"] --> Q{"Cạnh gốc là u -> v?"}
    Q -- "Có, trọng số 0" --> P["ans[v] = ans[u] + 1"]
    Q -- "Không, trọng số 1" --> M["ans[v] = ans[u] - 1"]
```

### Các bước giải

1. Xây danh sách kề: `u -> v` trọng số 0, `v -> u` trọng số 1.
2. BFS từ đỉnh 0, ghi cha của mỗi đỉnh và cộng trọng số các cạnh cây: đó là `ans[0]`.
3. Duyệt lại theo thứ tự BFS; với mỗi con `v` của `u`, `ans[v] = ans[u] + 1` nếu trọng số `u -> v` là 0, ngược lại `ans[u] - 1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt cây.
- **Bộ nhớ:** O(n). Dùng BFS thay cho đệ quy để tránh tràn ngăn xếp khi cây là một đường thẳng dài.

### Sau bài này bạn nên biết

- Khi đề hỏi "cho **mọi** đỉnh làm gốc", hãy nghĩ tới **đổi gốc**: tính một gốc, rồi xem đáp án thay đổi thế nào khi gốc dịch qua một cạnh.
- Cạnh có hướng trên cây có thể mã hóa thành trọng số 0/1 theo chiều duyệt.
- Cây sâu tới 10⁵ đỉnh: ưu tiên duyệt lặp (BFS hoặc ngăn xếp tự quản lý).

### Bài nâng cao gợi ý

- [1466. Reorder Routes to Make All Paths Lead to the City Zero](#p1466): chỉ hỏi cho một gốc, là bước 2 của bài này với chiều ngược lại.
- [834. Sum of Distances in Tree](#p0834): bài đổi gốc kinh điển, chuyển gốc làm thay đổi kích thước hai phía.
- [2581. Count Number of Possible Root Nodes](13-cay-nhi-phan.md#p2581): đổi gốc với chi phí là số dự đoán đúng.
- [310. Minimum Height Trees](#p0310): một câu hỏi khác về việc chọn gốc tốt nhất cho cây.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory)
- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p2867"></a>2867. Count Valid Paths in a Tree

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Tree, Depth-First Search, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Đề bài trên LeetCode](https://leetcode.com/problems/count-valid-paths-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2867-count-valid-paths-in-a-tree/)

### Bài toán hỏi gì

Cho một cây `n` đỉnh, đánh nhãn từ 1 đến `n`. Đếm số cặp đỉnh không thứ tự `(a, b)`, `a != b`, mà đường đi giữa chúng chứa **đúng một** đỉnh có nhãn là số nguyên tố.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp đỉnh, đi dọc đường và đếm số nguyên tố: O(n²) cặp, còn tệ hơn vì mỗi đường dài O(n).
- **Đổi góc nhìn: đếm theo đỉnh nguyên tố.** Mỗi đường hợp lệ chứa đúng một đỉnh nguyên tố `p`. Vậy ta có thể "giao" mỗi đường cho `p` của nó và đếm quanh từng `p`, không sợ trùng.
- **Gỡ các đỉnh nguyên tố ra khỏi cây.** Phần còn lại vỡ thành các **thành phần** chỉ gồm đỉnh không nguyên tố. Một đường hợp lệ đi qua `p` thì phần còn lại của nó phải nằm trọn trong các thành phần kề với `p` (nếu không nó sẽ chạm thêm một số nguyên tố khác).
- Quanh một đỉnh nguyên tố `p` với các thành phần kề kích thước `s₁, s₂, ...`:
  - đường từ `p` tới một đỉnh trong thành phần `i`: `sᵢ` đường;
  - đường từ thành phần `i` sang thành phần `j` qua `p`: `sᵢ · sⱼ` đường.
- Hai láng giềng khác nhau của `p` luôn thuộc hai thành phần khác nhau (cây không có chu trình), nên không đếm trùng. Duyệt láng giềng lần lượt với biến tích lũy `seen`: mỗi thành phần kích thước `s` cộng thêm `s · (seen + 1)`, rồi `seen += s`.
- **Công cụ:** sàng Eratosthenes để biết nhãn nào nguyên tố, và **Union-Find** (hoặc DFS) để tính kích thước các thành phần không nguyên tố.

### Kiến thức cần có trước

- Sàng Eratosthenes, xem [204. Count Primes](05-toan-va-bit.md#p0204).
- Union-Find với nén đường đi và gộp theo kích thước.
- Đếm cặp giữa các nhóm bằng tổng tích lũy, giống [2316. Count Unreachable Pairs of Nodes in an Undirected Graph](#p2316).

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, cạnh `1-2`, `1-3`, `2-4`, `2-5`. Số nguyên tố: 2, 3, 5. Gỡ chúng ra, các thành phần không nguyên tố là `{1}` và `{4}`.

```mermaid
flowchart TD
    N1["1"] --- N2(["2 nguyên tố"])
    N1 --- N3(["3 nguyên tố"])
    N2 --- N4["4"]
    N2 --- N5(["5 nguyên tố"])
```

Đếm quanh từng số nguyên tố:

```mermaid
flowchart LR
    P2["p = 2<br/>kề {1} (1), {4} (1)"] --> C2["1 + 1 * (1 + 1) = 3<br/>(2-1, 2-4, 1-4)"]
    P3["p = 3<br/>kề {1} (1)"] --> C3["1<br/>(3-1)"]
    P5["p = 5<br/>chỉ kề số nguyên tố 2"] --> C5["0"]
    C2 --> R(["Tổng 4"])
    C3 --> R
    C5 --> R
```

Công thức cộng dồn quanh một đỉnh nguyên tố:

```mermaid
flowchart TD
    A["seen = 0"] --> B["Lấy láng giềng v không nguyên tố"]
    B --> C["s = kích thước thành phần của v"]
    C --> D["total += s * (seen + 1)<br/>seen += s"]
    D --> B
```

### Các bước giải

1. Sàng Eratosthenes đến `n` (1 không phải số nguyên tố).
2. Union-Find: với mỗi cạnh có hai đầu đều không nguyên tố, gộp hai đầu và cập nhật kích thước.
3. Với mỗi đỉnh nguyên tố `p`, duyệt láng giềng không nguyên tố `v`: `s = size[find(v)]`, `total += s · (seen + 1)`, `seen += s`.
4. Trả về `total` (kiểu 64 bit, có thể tới khoảng `n²/2`).

### Độ phức tạp

- **Thời gian:** O(n log log n) cho sàng cộng gần O(n) cho Union-Find và duyệt láng giềng.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Đếm đường đi "có đúng một phần tử đặc biệt": **giao mỗi đường cho phần tử đặc biệt** rồi đếm quanh nó.
- Gỡ các đỉnh đặc biệt để cây vỡ thành thành phần; kích thước thành phần là thứ duy nhất cần biết.
- Mẫu đếm cặp giữa các nhóm: `total += s · seen` rồi `seen += s` tránh vòng lặp đôi.
- Kết quả cỡ `n²` vượt 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [2421. Number of Good Paths](#p2421): đếm đường trên cây bằng Union-Find, gộp theo thứ tự giá trị.
- [2316. Count Unreachable Pairs of Nodes in an Undirected Graph](#p2316): đếm cặp giữa các thành phần bằng tổng tích lũy.
- [204. Count Primes](05-toan-va-bit.md#p0204): luyện sàng Eratosthenes.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Math, Number Theory, Primality Test, Prime Number Sieve, Sieve Theory)
- [2507. Smallest Value After Replacing With Sum of Prime Factors](05-toan-va-bit.md#p2507) (Math, Number Theory, Primality Test, Prime Number Sieve, Sieve Theory)
- [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521) (Math, Number Theory, Primality Test, Prime Number Sieve, Sieve Theory)
- [2523. Closest Prime Numbers in Range](05-toan-va-bit.md#p2523) (Math, Number Theory, Primality Test, Prime Number Sieve, Sieve Theory)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Math, Number Theory, Primality Test, Prime Number Sieve, Sieve Theory)
- [1175. Prime Arrangements](05-toan-va-bit.md#p1175) (Math, Primality Test, Prime Number Sieve, Sieve Theory)

---

## <a id="p2872"></a>2872. Maximum Number of K-Divisible Components

**Độ khó:** Khó · **Tag:** Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-k-divisible-components/) · [Lời giải 4 ngôn ngữ](../../hard/2872-maximum-number-of-k-divisible-components/)

### Bài toán hỏi gì

Cho một cây `n` đỉnh, mỗi đỉnh mang một giá trị, và tổng mọi giá trị chia hết cho `k`. Được xóa một số cạnh để tách cây thành các thành phần liên thông sao cho tổng giá trị của **mỗi** thành phần đều chia hết cho `k`. Hỏi số thành phần nhiều nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập cạnh để xóa, 2^(n-1) khả năng. Không khả thi.
- **Đổi góc nhìn:** treo cây tại đỉnh 0. Xóa cạnh nối đỉnh `u` với cha nghĩa là tách nguyên **cây con** của `u` ra (cùng những gì còn lại trong nó). Vậy câu hỏi then chốt là: *cạnh nào có thể xóa?*
- **Quan sát:** nếu tổng cây con của `u` chia hết cho `k`, thì cắt cạnh phía trên `u` là **an toàn**: phần tách ra chia hết cho `k`, và phần còn lại có tổng `tổng toàn cây - tổng cây con`, cũng chia hết cho `k`. Ngược lại, nếu tổng cây con không chia hết cho `k`, thì dù cắt thế nào bên trong, thành phần chứa `u` sau khi cắt cạnh trên sẽ có tổng không chia hết (các phần đã tách bên trong đều chia hết, nên phần còn lại có cùng số dư với cả cây con).
- Như vậy mỗi cạnh có thể cắt **độc lập**: cạnh trên `u` cắt được khi và chỉ khi tổng cây con của `u` chia hết cho `k`. Cắt tất cả các cạnh đó là tối ưu, và đáp án = 1 + số cạnh cắt được = số đỉnh có tổng cây con chia hết cho `k` (gốc luôn thỏa).
- Tính tổng cây con là việc của **duyệt hậu thứ tự** (con trước, cha sau). Chỉ cần giữ tổng **theo modulo `k`** để số không phình to.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề từ danh sách cạnh.
- DFS hậu thứ tự, tính đại lượng của cây con từ các con, như [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) hay [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124).
- Số học đồng dư: `(a + b) mod k = ((a mod k) + (b mod k)) mod k`.
- Duyệt BFS rồi đi ngược thứ tự để thay đệ quy (tránh tràn ngăn xếp khi cây sâu).

### Ý tưởng và sơ đồ

Ví dụ: cạnh `0-2, 1-2, 1-3, 2-4`, giá trị `[1, 8, 1, 4, 4]`, `k = 6`. Treo tại 0, số trong ngoặc là tổng cây con:

```mermaid
flowchart TD
    N0["Đỉnh 0, giá trị 1<br/>tổng cây con 18: chia hết"] --> N2["Đỉnh 2, giá trị 1<br/>tổng cây con 17"]
    N2 --> N1["Đỉnh 1, giá trị 8<br/>tổng cây con 12: chia hết"]
    N2 --> N4["Đỉnh 4, giá trị 4<br/>tổng cây con 4"]
    N1 --> N3["Đỉnh 3, giá trị 4<br/>tổng cây con 4"]
```

Đỉnh 1 và gốc 0 có tổng chia hết cho 6, nên cắt cạnh 2-1 và được 2 thành phần: `{1, 3}` tổng 12 và `{0, 2, 4}` tổng 6.

Cách xử lý mỗi đỉnh khi đi ngược thứ tự BFS (con luôn được xử lý trước cha):

```mermaid
flowchart TD
    U["Đỉnh u, rem[u] đã cộng đủ các con chưa bị cắt"] --> Q{"rem[u] == 0?"}
    Q -- "Có" --> C["Đếm thêm 1 thành phần<br/>cắt cạnh lên cha"]
    Q -- "Không" --> P["rem[cha] = (rem[cha] + rem[u]) mod k"]
```

Khi `rem[u] = 0`, cộng nó vào cha hay không cũng như nhau, nên chỉ cần đếm.

### Các bước giải

1. Dựng danh sách kề; BFS từ đỉnh 0 để có thứ tự duyệt và mảng `parent`.
2. Khởi tạo `rem[u] = values[u] mod k`.
3. Đi ngược thứ tự BFS: nếu `rem[u] == 0` thì tăng đếm; ngược lại cộng `rem[u]` vào `rem[parent[u]]` (mod `k`).
4. Trả về số đếm (gốc luôn được đếm vì tổng cả cây chia hết cho `k`).

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách kề, thứ tự duyệt và mảng số dư.

### Sau bài này bạn nên biết

- "Xóa cạnh trên cây" = "tách một cây con": hãy nghĩ theo **tổng cây con** và DFS hậu thứ tự.
- Khi điều kiện cắt của từng cạnh **độc lập** với nhau, tham lam cắt mọi cạnh hợp lệ là tối ưu.
- Giữ tổng theo modulo để tránh tràn số (giá trị có thể tới 10^9, tổng lên tới 3·10^13).
- Thay đệ quy bằng BFS + duyệt ngược khi cây có thể là một đường dài.

### Bài nâng cao gợi ý

- [2440. Create Components With Same Value](#p2440): cũng cắt cạnh theo tổng cây con, nhưng phải thử các giá trị mục tiêu là ước của tổng.
- [1339. Maximum Product of Splitted Binary Tree](13-cay-nhi-phan.md#p1339): cắt một cạnh, cần tổng cây con ở mọi đỉnh.
- [2322. Minimum Score After Removals on a Tree](#p2322): cắt hai cạnh, dùng XOR cây con và quan hệ tổ tiên.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Depth-First Search, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Depth-First Search, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Depth-First Search, Tree)

---

## <a id="p2876"></a>2876. Count Visited Nodes in a Directed Graph

**Độ khó:** Khó · **Tag:** Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Memoization, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/) · [Lời giải 4 ngôn ngữ](../../hard/2876-count-visited-nodes-in-a-directed-graph/)

### Bài toán hỏi gì

Mỗi đỉnh của đồ thị có hướng có đúng một cạnh đi ra (không tự trỏ vào mình). Xuất phát từ một đỉnh, đi theo cạnh cho đến khi gặp lại đỉnh đã thăm. Với **mỗi** đỉnh xuất phát, hãy cho biết số đỉnh phân biệt đã thăm.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từ từng đỉnh, mỗi lần tối đa `n` bước, tổng O(n²). Với `n = 10^5` là quá chậm.
- **Hình dạng của đồ thị:** mỗi đỉnh bậc ra 1 là một **đồ thị hàm** (functional graph). Mỗi thành phần liên thông là đúng một chu trình, với các "cây" đổ dồn vào chu trình đó. Đi từ bất kỳ đỉnh nào, ta đi xuống cây rồi rơi vào chu trình và quay vòng.
- **Đáp án theo hình dạng:**
  - Đỉnh nằm trên chu trình: thăm đúng các đỉnh của chu trình, đáp án là **độ dài chu trình**.
  - Đỉnh nằm trên cây: thăm chính nó rồi mọi thứ mà đỉnh kế tiếp thăm, đáp án là `1 + ans[edges[u]]`. Đây là quy hoạch động trên đường đi.
- **Làm sao biết đỉnh nào trên chu trình?** Bóc dần các đỉnh có bậc vào bằng 0 (thuật toán Kahn). Đỉnh trên cây đều bị bóc hết; đỉnh trên chu trình không bao giờ về bậc vào 0. Thứ tự bóc còn cho thêm một món quà: mỗi đỉnh bị bóc **trước** đỉnh nó trỏ tới, nên đi ngược thứ tự bóc thì `ans[edges[u]]` luôn có sẵn.

### Kiến thức cần có trước

- Sắp xếp tô-pô bằng thuật toán Kahn (bậc vào + hàng đợi), như trong [207. Course Schedule](#p0207).
- Quy hoạch động / ghi nhớ trên đồ thị không chu trình.
- Khái niệm đồ thị hàm: bậc ra đúng 1, mỗi thành phần có đúng một chu trình.

### Ý tưởng và sơ đồ

Ví dụ `edges = [1, 2, 0, 0]`: chu trình `0 → 1 → 2 → 0`, đỉnh 3 trỏ vào 0.

```mermaid
flowchart LR
    N3["3: ans = 1 + ans[0] = 4"] --> N0["0: chu trình, ans = 3"]
    N0 --> N1["1: chu trình, ans = 3"]
    N1 --> N2["2: chu trình, ans = 3"]
    N2 --> N0
```

Ba pha của thuật toán:

```mermaid
flowchart TD
    A["Đếm bậc vào của mọi đỉnh"] --> B["Kahn: bóc đỉnh bậc vào 0,<br/>ghi lại thứ tự bóc"]
    B --> C["Đỉnh còn bậc vào dương nằm trên chu trình:<br/>đi vòng để đo độ dài, gán cho cả chu trình"]
    C --> D["Đi ngược thứ tự bóc:<br/>ans[u] = ans[edges[u]] + 1"]
    D --> R(["Trả về ans"])
```

Với ví dụ trên: chỉ đỉnh 3 bị bóc; 0, 1, 2 còn bậc vào dương và tạo chu trình dài 3; cuối cùng `ans[3] = 3 + 1 = 4`. Kết quả `[3, 3, 3, 4]`.

### Các bước giải

1. Tính `indeg[v]` cho mọi đỉnh.
2. Đưa các đỉnh có `indeg = 0` vào danh sách `order`; lần lượt lấy `u`, giảm `indeg[edges[u]]`, nếu về 0 thì thêm vào `order`.
3. Với mỗi đỉnh còn `indeg > 0` mà chưa có đáp án: đi theo cạnh đến khi quay về, thu được chu trình; gán độ dài cho mọi đỉnh trên đó.
4. Duyệt `order` từ cuối về đầu, đặt `ans[u] = ans[edges[u]] + 1`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh bị bóc tối đa một lần, mỗi chu trình được đi một lần.
- **Bộ nhớ:** O(n) cho bậc vào, thứ tự bóc và đáp án.

### Sau bài này bạn nên biết

- Nhận ra **đồ thị hàm** (mỗi đỉnh một cạnh ra) là nửa lời giải: "chu trình + cây đổ vào".
- Kahn không chỉ để sắp xếp tô-pô: phần **không bóc được** chính là các chu trình.
- Thứ tự bóc của Kahn là thứ tự tô-pô của phần cây, nên đi ngược lại sẽ cho thứ tự đúng để làm DP.
- Cách khác: DFS với ngăn xếp đường đi và đánh dấu trạng thái; cùng O(n) nhưng dễ sai hơn và có thể tràn đệ quy.

### Bài nâng cao gợi ý

- [2360. Longest Cycle in a Graph](#p2360): cũng là đồ thị bậc ra tối đa 1, tìm chu trình dài nhất.
- [2127. Maximum Employees to Be Invited to a Meeting](#p2127): đồ thị hàm, kết hợp chu trình và chuỗi dài nhất đổ vào chu trình độ dài 2.
- [802. Find Eventual Safe States](#p0802): bóc đỉnh theo Kahn trên đồ thị đảo để tách phần có chu trình.

### Bài liên quan (cùng tag)

- [2127. Maximum Employees to Be Invited to a Meeting](#p2127) (Depth-First Search, Dynamic Programming, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [329. Longest Increasing Path in a Matrix](#p0329) (Depth-First Search, Dynamic Programming, Graph Theory, Memoization, Topological Sort)
- [802. Find Eventual Safe States](#p0802) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [2328. Number of Increasing Paths in a Grid](10-quy-hoach-dong.md#p2328) (Depth-First Search, Dynamic Programming, Graph Theory, Memoization, Topological Sort)
- [2360. Longest Cycle in a Graph](#p2360) (Depth-First Search, Graph Theory, Kosaraju's Algorithm, Tarjan's SCC Algorithm, Topological Sort)
- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913) (Dynamic Programming, Graph Theory, Memoization, Topological Sort)

---

## <a id="p2920"></a>2920. Maximum Points After Collecting Coins From All Nodes

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Memoization, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/2920-maximum-points-after-collecting-coins-from-all-nodes/)

### Bài toán hỏi gì

Một cây gốc 0, mỗi đỉnh có một số xu. Ta phải thu xu ở mọi đỉnh, cha trước con. Ở mỗi đỉnh chọn một trong hai cách: lấy toàn bộ số xu hiện có trừ đi `k` điểm, hoặc lấy một nửa (làm tròn xuống) nhưng đồng thời **chia đôi số xu của toàn bộ cây con** bên dưới. Tìm tổng điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** mỗi đỉnh có 2 lựa chọn, tổng cộng `2^n` cách, không thể vét.
- **Cái gì thực sự ảnh hưởng đến một đỉnh?** Chỉ có **số lần chia đôi** mà các tổ tiên của nó đã áp dụng. Thứ tự hay danh tính của các tổ tiên đó không quan trọng: chia đôi `j` lần với làm tròn xuống chính là `coins >> j`.
- Vậy trạng thái của một đỉnh là cặp `(u, j)`. Đây là mẫu **DP trên cây có thêm một chiều trạng thái**.
- **Quan sát quyết định để chặn kích thước trạng thái:** số xu tối đa `10^4 < 2^14`, nên sau 14 lần chia đôi mọi giá trị đều thành 0, chia thêm cũng không đổi gì. Do đó `j` chỉ cần chạy từ 0 đến 14: 15 trạng thái mỗi đỉnh.
- Với mỗi `(u, j)` ta so hai lựa chọn; các cây con độc lập với nhau khi đã biết `j`, nên cộng kết quả của các con lại.

### Kiến thức cần có trước

- Duyệt cây (DFS/BFS) và tính toán từ lá lên gốc.
- DP trên cây cơ bản như [337. House Robber III](13-cay-nhi-phan.md#p0337).
- Phép dịch phải `>>` như phép chia đôi làm tròn xuống.

### Ý tưởng và sơ đồ

Gọi `best[u][j]` là số điểm lớn nhất thu được từ cây con gốc `u` khi đã có `j` lần chia đôi tác động lên nó:

- Cách 1: `(coins[u] >> j) - k + Σ best[c][j]`
- Cách 2: `(coins[u] >> (j + 1)) + Σ best[c][min(j + 1, 14)]`

```mermaid
flowchart TD
    U["best[u][j]"] --> W1["Cách 1: lấy coins >> j, trừ k"]
    U --> W2["Cách 2: lấy coins >> (j+1)"]
    W1 --> C1["các con ở trạng thái j"]
    W2 --> C2["các con ở trạng thái min(j+1, 14)"]
    C1 --> M(["best[u][j] = max của hai cách"])
    C2 --> M
```

Thứ tự tính: lá trước, gốc sau. Để tránh đệ quy quá sâu trên cây dạng đường thẳng (tới `10^5` đỉnh), ta lấy thứ tự BFS từ gốc rồi duyệt ngược, mỗi đỉnh cộng hàng kết quả của mình vào tổng của cha.

```mermaid
flowchart LR
    B["BFS từ gốc 0<br/>ghi thứ tự và cha"] --> R["duyệt ngược thứ tự"]
    R --> C["tính hàng best[u][0..14]<br/>từ tổng các con"]
    C --> P["cộng hàng vào childSum[cha]"]
    P --> R
    C --> A(["đáp án best[0][0]"])
```

Ví dụ đường `0-1-2-3`, xu `[10, 10, 3, 3]`, `k = 5`: lấy kiểu 1 ở hai đỉnh đầu (5 + 5 điểm), rồi kiểu 2 ở hai đỉnh sau (1 + 0 điểm) cho tổng 11, tốt hơn việc trừ `k` ở các đỉnh nhỏ.

### Các bước giải

1. Dựng danh sách kề, chạy BFS từ đỉnh 0 để có thứ tự và cha của từng đỉnh.
2. Duyệt các đỉnh theo thứ tự ngược. Với mỗi `j` từ 0 đến 14, tính hai cách từ `childSum[u]` và lấy giá trị lớn hơn.
3. Cộng hàng vừa tính vào `childSum[cha]`.
4. Trả về `best[0][0]`.

### Độ phức tạp

- **Thời gian:** O(15 · n): mỗi đỉnh tính 15 trạng thái, mỗi trạng thái O(1) nhờ tổng con đã cộng sẵn.
- **Bộ nhớ:** O(15 · n) cho bảng tổng của các con.

### Sau bài này bạn nên biết

- Khi một thao tác ảnh hưởng **cả cây con**, hãy tìm đại lượng tối thiểu mô tả ảnh hưởng tích lũy (ở đây là số lần chia đôi) và đưa nó vào trạng thái.
- Giới hạn giá trị nhỏ (`10^4`) là gợi ý để **chặn trên số trạng thái**: sau `log2(max)` lần chia, mọi thứ bằng 0.
- Nhớ dùng `min(j + 1, 14)` để không vượt khỏi bảng.
- Với cây lớn, thay đệ quy bằng thứ tự BFS duyệt ngược để tránh tràn ngăn xếp.
- Điểm có thể âm (khi `k` lớn hơn số xu), nên đừng khởi tạo giá trị tốt nhất bằng 0 một cách vô tình.

### Bài nâng cao gợi ý

- [337. House Robber III](13-cay-nhi-phan.md#p0337): DP trên cây với trạng thái chọn hoặc không chọn đỉnh, nền tảng của bài này.
- [2925. Maximum Score After Applying Operations on a Tree](#p2925): DP trên cây, mỗi đỉnh quyết định giữ hay lấy để bảo vệ mọi đường đi tới lá.
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968): DP trên cây với nhiều trạng thái hơn cho mỗi đỉnh.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): tính từ lá lên gốc trên cây tổng quát cho bởi mảng cha.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](13-cay-nhi-phan.md#p2538) (Array, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](#p2846) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](13-cay-nhi-phan.md#p3553) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3575. Maximum Good Subtree Score](13-cay-nhi-phan.md#p3575) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2924"></a>2924. Find Champion II

**Độ khó:** Trung bình · **Tag:** Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-champion-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2924-find-champion-ii/)

### Bài toán hỏi gì

Có `n` đội, quan hệ "mạnh hơn" cho dưới dạng các cạnh có hướng `u → v` (đội `u` mạnh hơn đội `v`), và đồ thị không có chu trình. Đội vô địch là đội không bị đội nào mạnh hơn. Trả về đội đó nếu nó **duy nhất**, ngược lại trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** từ mỗi đội chạy DFS xem nó có đi tới mọi đội khác không, mất O(n · (n + m)).
- **Đọc kỹ định nghĩa:** "không bị đội nào mạnh hơn" nghĩa là **không có cạnh nào đi vào** đội đó, tức bậc vào bằng 0. Không cần tìm đường đi.
- Câu hỏi còn lại: nếu chỉ có một đội bậc vào 0, nó có thực sự mạnh hơn mọi đội không? Có, nhờ tính **không chu trình**: từ bất kỳ đỉnh nào, đi ngược các cạnh mãi thì phải dừng lại ở một đỉnh bậc vào 0 (không thể quay vòng). Nếu đỉnh như vậy là duy nhất, mọi đỉnh đều đi ngược về nó, tức nó đi tới mọi đỉnh.
- Nếu có từ hai đỉnh bậc vào 0 trở lên, không đỉnh nào trong số đó mạnh hơn đỉnh kia, nên không có nhà vô địch duy nhất.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào của một đỉnh.
- Tính chất của DAG: luôn có ít nhất một đỉnh nguồn (bậc vào 0); nền tảng của sắp xếp topo như trong [207. Course Schedule](#p0207).
- Bài dễ hơn cùng chủ đề: [2923. Find Champion I](01-mang-va-bang-bam.md#p2923).

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, cạnh `0→2`, `1→3`, `1→2`: đỉnh 0 và 1 đều có bậc vào 0, nên đáp án là `-1`.

```mermaid
flowchart LR
    N0(("0")) --> N2(("2"))
    N1(("1")) --> N3(("3"))
    N1 --> N2
    N0 -.- X["0 và 1 đều không bị ai thắng<br/>không có vô địch duy nhất"]
    N1 -.- X
```

Quy trình quyết định:

```mermaid
flowchart TD
    A["đánh dấu mọi đỉnh là đích của một cạnh"] --> B["đếm các đỉnh chưa bị đánh dấu"]
    B --> Q{"đúng một đỉnh?"}
    Q -- "Có" --> R1(["trả về đỉnh đó"])
    Q -- "Không" --> R2(["trả về -1"])
```

### Các bước giải

1. Tạo mảng `beaten` dài `n`, ban đầu toàn `false`.
2. Với mỗi cạnh `u → v`, đặt `beaten[v] = true`.
3. Duyệt các đội: nếu gặp đội chưa bị đánh dấu thứ hai thì trả về `-1` ngay; nếu chỉ có đúng một thì trả về nó.

### Độ phức tạp

- **Thời gian:** O(n + m), một lượt qua các cạnh và một lượt qua các đỉnh.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Trong DAG, "đỉnh nguồn duy nhất" tương đương "đỉnh đi tới được mọi đỉnh". Đây là hệ quả của việc đi ngược cạnh luôn dừng ở một nguồn.
- Nhiều câu hỏi về đồ thị chỉ cần **bậc vào / bậc ra**, không cần BFS hay DFS. Hãy thử đếm bậc trước khi viết duyệt đồ thị.
- Trường hợp biên: `n = 1` không có cạnh, đáp án là 0; nhiều đỉnh không có cạnh nào thì là `-1`.

### Bài nâng cao gợi ý

- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): tập nhỏ nhất đi tới mọi đỉnh trong DAG chính là tập các đỉnh bậc vào 0.
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): xác định người đặc biệt qua bậc vào và bậc ra.
- [207. Course Schedule](#p0207): sắp xếp topo bằng cách gỡ dần các đỉnh bậc vào 0.
- [2923. Find Champion I](01-mang-va-bang-bam.md#p2923): cùng bài nhưng quan hệ cho dưới dạng ma trận đầy đủ.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Graph Theory)
- [207. Course Schedule](#p0207) (Graph Theory)
- [210. Course Schedule II](#p0210) (Graph Theory)
- [310. Minimum Height Trees](#p0310) (Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Graph Theory)

---

## <a id="p2925"></a>2925. Maximum Score After Applying Operations on a Tree

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Tree, Depth-First Search, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2925-maximum-score-after-applying-operations-on-a-tree/)

### Bài toán hỏi gì

Một cây gốc 0, mỗi đỉnh có một giá trị dương. Lấy một đỉnh thì cộng giá trị của nó vào điểm và đặt nó về 0. Cây phải luôn "khỏe": mọi đường đi từ gốc xuống một lá vẫn còn ít nhất một đỉnh khác 0. Tìm số điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập đỉnh để lấy, `2^n` khả năng.
- **Đảo ngược câu hỏi:** điểm = `tổng mọi giá trị - tổng các giá trị để lại`. Tối đa hóa phần lấy chính là **tối thiểu hóa phần để lại**, với điều kiện phần để lại "chặn" được mọi đường từ gốc xuống lá.
- Giờ nhìn một đỉnh `u` và hỏi: "cần để lại ít nhất bao nhiêu trong cây con của `u` để mọi đường từ `u` xuống lá đều có một đỉnh khác 0?". Có đúng hai cách:
  - giữ chính `u`: chặn được mọi đường đi qua nó, cả cây con bên dưới lấy hết;
  - lấy `u`: khi đó **mỗi cây con** của các con phải tự bảo vệ mình.
- Một lá thì không có lựa chọn: phải giữ lại chính nó.
- Hai cách này chỉ phụ thuộc vào kết quả của các con, nên đây là **DP trên cây** thuần túy, tính từ lá lên gốc.

### Kiến thức cần có trước

- Duyệt cây và tính từ lá lên gốc (hậu thứ tự).
- DP trên cây với hai lựa chọn ở mỗi đỉnh, như [337. House Robber III](13-cay-nhi-phan.md#p0337).
- Kỹ thuật "tối đa phần lấy = tổng - tối thiểu phần bỏ".

### Ý tưởng và sơ đồ

Gọi `keep[u]` là tổng nhỏ nhất phải để lại trong cây con của `u`:

- `u` là lá: `keep[u] = values[u]`
- ngược lại: `keep[u] = min(values[u], Σ keep[c])`

```mermaid
flowchart TD
    U{"u có con?"} -- "Không: lá" --> L["keep[u] = values[u]"]
    U -- "Có" --> K1["giữ u: để lại values[u]"]
    U -- "Có" --> K2["lấy u: để lại tổng keep của các con"]
    K1 --> M(["keep[u] = min của hai cách"])
    K2 --> M
```

Ví dụ cây: gốc 0 (giá trị 10) có con 1 (giá trị 1) và 2 (giá trị 50); đỉnh 1 có hai lá 3 (giá trị 2) và 4 (giá trị 3).

```mermaid
flowchart TD
    N0["0: v=10<br/>keep = min(10, 1 + 50) = 10"] --> N1["1: v=1<br/>keep = min(1, 2 + 3) = 1"]
    N0 --> N2["2: lá v=50<br/>keep = 50"]
    N1 --> N3["3: lá v=2<br/>keep = 2"]
    N1 --> N4["4: lá v=3<br/>keep = 3"]
```

Tổng là 66, phải để lại 10 (chính gốc), nên điểm tối đa là 56.

### Các bước giải

1. Dựng danh sách kề, BFS từ gốc để có thứ tự duyệt và cha của từng đỉnh.
2. Duyệt các đỉnh theo thứ tự BFS ngược: nếu đỉnh chưa có con nào thì `keep = values[u]`, ngược lại `keep = min(values[u], childKeep[u])`.
3. Cộng `keep[u]` vào `childKeep[cha]` và đánh dấu cha có con.
4. Trả về `tổng values - keep[0]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và mỗi cạnh xử lý một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng phụ.

### Sau bài này bạn nên biết

- Khi đề ràng buộc "phải còn lại ít nhất một thứ trên mỗi đường", hãy chuyển sang **tối thiểu hóa phần để lại**: thường gọn hơn nhiều.
- Giá trị dương đảm bảo giữ một đỉnh luôn đủ bảo vệ cả cây con; nếu có giá trị 0 thì lập luận phải xem lại.
- Tổng giá trị có thể tới `10^14`, dùng số nguyên 64 bit.
- Duyệt BFS ngược thay cho đệ quy để an toàn với cây sâu.

### Bài nâng cao gợi ý

- [2920. Maximum Points After Collecting Coins From All Nodes](#p2920): DP trên cây với thêm một chiều trạng thái (số lần chia đôi).
- [337. House Robber III](13-cay-nhi-phan.md#p0337): DP trên cây kinh điển với hai trạng thái chọn / không chọn.
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124): tổng hợp kết quả từ các cây con để tối ưu trên đường đi.
- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): tính đại lượng dồn từ lá lên gốc để đếm số bước.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [834. Sum of Distances in Tree](#p0834) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](13-cay-nhi-phan.md#p1372) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](13-cay-nhi-phan.md#p1373) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2948"></a>2948. Make Lexicographically Smallest Array by Swapping Elements

**Độ khó:** Trung bình · **Tag:** Array, Union-Find, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/) · [Lời giải 4 ngôn ngữ](../../medium/2948-make-lexicographically-smallest-array-by-swapping-elements/)

### Bài toán hỏi gì

Được phép đổi chỗ hai phần tử bất kỳ nếu giá trị của chúng chênh nhau không quá `limit`, và làm bao nhiêu lần cũng được. Tìm mảng nhỏ nhất theo thứ tự từ điển có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đổi chỗ, ví dụ sắp xếp nổi bọt chỉ với các cặp được phép. Vừa chậm (O(n²)) vừa khó chứng minh đúng, vì đôi khi cần đi "đường vòng" qua phần tử trung gian.
- **Câu hỏi then chốt:** phần tử nào có thể đến được vị trí nào? Nếu `a` đổi được với `b`, `b` đổi được với `c`, thì bằng chuỗi đổi chỗ, ba phần tử có thể xếp theo **bất kỳ hoán vị nào**. Quan hệ "đổi được" sinh ra các **nhóm** (thành phần liên thông), và trong mỗi nhóm thì tự do hoàn toàn.
- **Tìm nhóm không cần đồ thị:** sắp xếp các giá trị. Hai giá trị kề nhau trong thứ tự đã sắp cùng nhóm khi chênh lệch ≤ `limit`. Một khoảng trống > `limit` giữa hai giá trị kề nhau tách nhóm hoàn toàn, vì không có giá trị nào nằm trong khoảng trống để làm cầu nối. Vậy mỗi nhóm là một **đoạn liên tiếp** trong mảng đã sắp.
- **Xếp trong nhóm:** để nhỏ nhất theo từ điển, vị trí nào đứng trước phải nhận giá trị nhỏ hơn. Lấy các vị trí của nhóm theo thứ tự tăng dần, đặt các giá trị của nhóm theo thứ tự tăng dần vào.

Không cần Union-Find dù thẻ đề có ghi: sắp xếp đã cho sẵn cấu trúc nhóm.

### Kiến thức cần có trước

- Sắp xếp chỉ số theo giá trị (argsort).
- Thành phần liên thông và tính bắc cầu, như ý tưởng của Union-Find.
- Thứ tự từ điển: so sánh từ vị trí đầu tiên khác nhau.

### Ý tưởng và sơ đồ

Lần theo `nums = [1, 7, 6, 18, 2, 1]`, `limit = 3`. Giá trị đã sắp: `1, 1, 2, 6, 7, 18`.

```mermaid
flowchart LR
    G1["Nhóm A: 1, 1, 2<br/>vị trí 0, 4, 5"] -- "khoảng 2 → 6 = 4 > 3" --> G2["Nhóm B: 6, 7<br/>vị trí 1, 2"]
    G2 -- "khoảng 7 → 18 = 11 > 3" --> G3["Nhóm C: 18<br/>vị trí 3"]
```

Đổ giá trị vào vị trí của từng nhóm:

```mermaid
flowchart TD
    A["Nhóm A: vị trí 0, 4, 5 nhận 1, 1, 2"] --> R["Kết quả<br/>[1, 6, 7, 18, 1, 2]"]
    B["Nhóm B: vị trí 1, 2 nhận 6, 7"] --> R
    C["Nhóm C: vị trí 3 nhận 18"] --> R
```

Để ý vị trí 4 vẫn mang số 1 chứ không phải 2: số 2 không thể vượt qua nhóm B để lên đầu, nhưng trong nhóm A các giá trị nhỏ được dồn về vị trí sớm nhất của nhóm.

### Các bước giải

1. Tạo `order` = các chỉ số sắp theo giá trị tăng dần.
2. Duyệt `order`, cắt nhóm mới mỗi khi hai giá trị liên tiếp chênh hơn `limit`.
3. Với mỗi nhóm: sắp các chỉ số của nhóm tăng dần, rồi gán lần lượt các giá trị (đã tăng dần) vào các chỉ số đó.
4. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) cho các lần sắp xếp (tổng kích thước các nhóm là n).
- **Bộ nhớ:** O(n) cho `order` và mảng kết quả.

### Sau bài này bạn nên biết

- "Đổi chỗ được bao nhiêu lần cũng được" gần như luôn có nghĩa: tìm thành phần liên thông, rồi trong mỗi thành phần được tự do sắp xếp.
- Khi quan hệ dựa trên khoảng cách giá trị, sắp xếp biến thành phần liên thông thành các đoạn liên tiếp.
- Cẩn thận tràn số khi trừ hai giá trị lớn trong ngôn ngữ dùng `int`.

### Bài nâng cao gợi ý

- [1202. Smallest String With Swaps](#p1202): cùng tư tưởng, nhưng nhóm được cho bởi các cặp chỉ số, cần Union-Find.
- [1061. Lexicographically Smallest Equivalent String](#p1061): lớp tương đương và chọn đại diện nhỏ nhất.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): chia giá trị thành các đoạn liên tiếp sau khi "sắp xếp" ngầm.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](#p0721) (Array, Sorting, Union-Find)
- [1202. Smallest String With Swaps](#p1202) (Array, Sorting, Union-Find)
- [1632. Rank Transform of a Matrix](#p1632) (Array, Sorting, Union-Find)
- [1697. Checking Existence of Edge Length Limited Paths](#p1697) (Array, Sorting, Union-Find)
- [1998. GCD Sort of an Array](05-toan-va-bit.md#p1998) (Array, Sorting, Union-Find)
- [2421. Number of Good Paths](#p2421) (Array, Sorting, Union-Find)

---

## <a id="p2959"></a>2959. Number of Possible Sets of Closing Branches

**Độ khó:** Khó · **Tag:** Bit Manipulation, Graph Theory, Heap (Priority Queue), Enumeration, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/) · [Lời giải 4 ngôn ngữ](../../hard/2959-number-of-possible-sets-of-closing-branches/)

### Bài toán hỏi gì

Có tối đa 10 chi nhánh nối với nhau bằng các con đường có độ dài (đồ thị vô hướng có trọng số, có thể có nhiều đường giữa cùng một cặp). Có thể đóng cửa một số chi nhánh; đường đi chỉ được qua chi nhánh còn mở. Đếm số cách đóng sao cho mọi cặp chi nhánh còn mở đều đi được tới nhau với khoảng cách ngắn nhất không vượt `maxDistance`.

### Cách nghĩ

- **Nhìn ràng buộc trước:** `n ≤ 10`, tức chỉ có 2¹⁰ = 1024 tập chi nhánh còn mở. Đây là tín hiệu rõ ràng của **liệt kê tập con bằng bitmask**.
- **Kiểm tra một tập:** cần khoảng cách ngắn nhất giữa **mọi cặp** chi nhánh mở, chỉ đi qua chi nhánh mở. Đồ thị tối đa 10 đỉnh nên **Floyd-Warshall** O(n³) = 1000 phép là đơn giản và đủ nhanh: 1024 × 1000 ≈ 10⁶.
- **Chỉ đi qua chi nhánh mở:** trong Floyd-Warshall, chỉ cho đỉnh trung gian `m` và hai đầu `a`, `b` chạy trên các đỉnh mở. Đỉnh đóng không bao giờ được dùng làm trạm trung chuyển.
- **Đường song song:** giữa hai chi nhánh có thể có nhiều đường; chỉ giữ đường ngắn nhất khi dựng ma trận ban đầu.
- **Trường hợp biên:** tập rỗng (đóng hết) và tập một phần tử luôn hợp lệ, vì không có cặp nào để kiểm tra. Hai chi nhánh mở mà không có đường nối thì khoảng cách vô cùng, không hợp lệ.

Thẻ đề có nhắc hàng đợi ưu tiên (Dijkstra từ mọi đỉnh), nhưng với 10 đỉnh thì Floyd-Warshall gọn hơn nhiều.

### Kiến thức cần có trước

- Liệt kê tập con bằng bitmask, như [78. Subsets](09-quay-lui.md#p0078).
- Thuật toán Floyd-Warshall cho khoảng cách mọi cặp.
- Biểu diễn đồ thị bằng ma trận kề có trọng số.

### Ý tưởng và sơ đồ

Toàn cảnh thuật toán:

```mermaid
flowchart TD
    A["Ma trận gốc: giữ đường ngắn nhất mỗi cặp"] --> B["Duyệt mask = 0 .. 2^n - 1"]
    B --> C["Chép ma trận, dist[x][x] = 0 với x mở"]
    C --> D["Floyd-Warshall chỉ trên đỉnh mở"]
    D --> E{"Mọi cặp mở có dist ≤ maxDistance?"}
    E -- "Có" --> F["Đếm + 1"]
    E -- "Không" --> G["Bỏ qua"]
    F --> B
    G --> B
```

Lần theo ví dụ ba chi nhánh: đường 0-1 dài 2, 1-2 dài 10, 0-2 dài 10, `maxDistance = 5`.

```mermaid
flowchart LR
    E0["Mở {}: hợp lệ"] --> E1["Mở {0}, {1}, {2}: hợp lệ"]
    E1 --> E2["Mở {0,1}: 2 ≤ 5, hợp lệ"]
    E2 --> E3["Mở {0,2}: 10, {1,2}: 10<br/>không hợp lệ"]
    E3 --> E4["Mở {0,1,2}: 1 tới 2 cần 10<br/>không hợp lệ"]
    E4 --> R(["Tổng = 5"])
```

### Các bước giải

1. Dựng ma trận `base` với vô cùng, gán `base[u][v] = base[v][u] = min(hiện tại, w)` cho mỗi đường.
2. Với mỗi `mask` từ 0 tới 2ⁿ - 1: lấy danh sách đỉnh mở, chép `base`, đặt đường chéo của đỉnh mở bằng 0.
3. Chạy Floyd-Warshall với `m`, `a`, `b` chỉ trên đỉnh mở.
4. Nếu mọi `dist[a][b]` giữa các đỉnh mở đều ≤ `maxDistance` thì đếm.
5. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n³), khoảng 10⁶ phép với n = 10.
- **Bộ nhớ:** O(n²) cho ma trận khoảng cách.

### Sau bài này bạn nên biết

- `n ≤ 15` hoặc nhỏ hơn thường gợi ý liệt kê tập con bằng bitmask.
- Floyd-Warshall dễ "giới hạn" vào một tập đỉnh: chỉ cần lọc đỉnh trung gian.
- Nhớ xử lý cạnh song song và giá trị vô cùng (tránh tràn số khi cộng hai giá trị vô cùng trong `int`).

### Bài nâng cao gợi ý

- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): Floyd-Warshall với ngưỡng khoảng cách.
- [1617. Count Subtrees With Max Distance Between Cities](#p1617): liệt kê tập con đỉnh và kiểm tra khoảng cách trên cây.
- [743. Network Delay Time](#p0743): đường đi ngắn nhất từ một nguồn bằng Dijkstra, đối chiếu với cách mọi cặp.
- [847. Shortest Path Visiting All Nodes](#p0847): kết hợp bitmask và đồ thị.

### Bài liên quan (cùng tag)

- [3594. Minimum Time to Transport All Individuals](#p3594) (Bit Manipulation, Graph Theory, Heap (Priority Queue), Shortest Path)
- [743. Network Delay Time](#p0743) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p2973"></a>2973. Find Number of Coins to Place in Tree Nodes

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Sorting, Heap (Priority Queue), DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/2973-find-number-of-coins-to-place-in-tree-nodes/)

### Bài toán hỏi gì

Cây gốc 0, mỗi nút có một giá trị chi phí (có thể âm). Với mỗi nút: nếu cây con của nó có ít hơn 3 nút thì ghi 1; ngược lại ghi tích lớn nhất của ba chi phí khác nhau trong cây con, hoặc 0 nếu tích đó âm.

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, gom toàn bộ chi phí của cây con rồi sắp xếp: tổng có thể tới O(n²) phần tử (cây dạng chuỗi).
- **Câu hỏi then chốt:** để biết tích ba số lớn nhất của một tập, ta cần **những phần tử nào**? Trả lời: tích lớn nhất luôn là một trong hai: **ba số lớn nhất** nhân nhau, hoặc **hai số nhỏ nhất** (hai số âm cho tích dương) nhân **số lớn nhất**.
- Vậy mỗi cây con chỉ cần "báo cáo" lên cha **năm con số**: ba lớn nhất và hai nhỏ nhất. Tập năm số này đóng kín khi gộp: ba lớn nhất của cây cha chắc chắn nằm trong ba lớn nhất của các cây con cộng với giá trị của chính nút cha.
- Đây là **DP trên cây** dạng hậu thứ tự: xử lý con trước cha, mỗi nút gộp thông tin rút gọn của các con.
- Cây có thể là chuỗi dài 2·10^4 nút: dùng ngăn xếp tự quản lý thay vì đệ quy để tránh tràn ngăn xếp.

### Kiến thức cần có trước

- Duyệt cây DFS, thứ tự hậu tố (con trước cha).
- Biểu diễn cây bằng danh sách kề từ danh sách cạnh.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): tích ba số lớn nhất từ ba lớn nhất hoặc hai nhỏ nhất.

### Ý tưởng và sơ đồ

Mỗi nút gộp giá trị của mình với "bản tóm tắt" của các con:

```mermaid
flowchart TD
    C1["Con 1: 3 lớn nhất + 2 nhỏ nhất"] --> U["Nút u: gộp, sắp xếp<br/>giữ lại 3 lớn nhất + 2 nhỏ nhất"]
    C2["Con 2: 3 lớn nhất + 2 nhỏ nhất"] --> U
    V["Chi phí của chính u"] --> U
    U --> Q{"Cây con có ≥ 3 nút?"}
    Q -- "Không" --> A1(["Ghi 1"])
    Q -- "Có" --> A2(["max(tích 3 lớn nhất, 2 nhỏ nhất × lớn nhất)<br/>âm thì ghi 0"])
```

Ví dụ: cạnh `0-1, 1-2, 1-3, 3-4`, chi phí `[-5, -4, 3, -2, 6]`:

```mermaid
flowchart LR
    N4["Nút 4: {6}<br/>ghi 1"] --> N3["Nút 3: {-2, 6}<br/>ghi 1"]
    N2["Nút 2: {3}<br/>ghi 1"] --> N1["Nút 1: {-4, -2, 3, 6}<br/>max(-36, 48) = 48"]
    N3 --> N1
    N1 --> N0["Nút 0: {-5, -4, -2, 3, 6}<br/>max(-36, 120) = 120"]
```

### Các bước giải

1. Dựng danh sách kề; dùng ngăn xếp để lấy thứ tự DFS từ gốc 0 và ghi lại cha của mỗi nút.
2. Duyệt thứ tự đó **ngược lại** (con luôn xong trước cha).
3. Tại nút `u`: sắp xếp danh sách giá trị đã gom, cắt còn 2 nhỏ nhất và 3 lớn nhất.
4. Nếu kích thước cây con dưới 3, ghi 1; ngược lại ghi `max(tích 3 lớn nhất, 2 nhỏ nhất × lớn nhất, 0)`.
5. Cộng kích thước của `u` vào cha và đẩy năm giá trị của `u` vào danh sách của cha.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút sắp xếp tối đa `1 + 5 × số con` phần tử, tổng trên cả cây là O(n) (nhân một thừa số log nhỏ).
- **Bộ nhớ:** O(n) cho danh sách kề và danh sách tạm.

### Sau bài này bạn nên biết

- DP trên cây thường hỏi: "cha cần biết **tối thiểu** những gì từ con?". Thu gọn thông tin là chìa khóa.
- Tích lớn nhất của ba số phải tính cả trường hợp hai số âm.
- Tích có thể tới 10^12: dùng kiểu 64 bit trong C#; trong JS vẫn an toàn vì nhỏ hơn 2^53.
- Với cây sâu, viết DFS lặp để tránh tràn ngăn xếp (nhất là Python).

### Bài nâng cao gợi ý

- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): phiên bản trên mảng, nền tảng của quan sát "3 lớn nhất hoặc 2 nhỏ nhất".
- [1339. Maximum Product of Splitted Binary Tree](13-cay-nhi-phan.md#p1339): lại là thông tin tổng hợp theo cây con.
- [1519. Number of Nodes in the Sub-Tree With the Same Label](#p1519): gộp thông tin của các con lên cha theo hậu thứ tự.
- [2003. Smallest Missing Genetic Value in Each Subtree](13-cay-nhi-phan.md#p2003): câu hỏi cho từng cây con, cần cách gộp thông minh hơn.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [834. Sum of Distances in Tree](#p0834) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](13-cay-nhi-phan.md#p1372) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](13-cay-nhi-phan.md#p1373) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2976"></a>2976. Minimum Cost to Convert String I

**Độ khó:** Trung bình · **Tag:** Array, String, Graph Theory, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-i/) · [Lời giải 4 ngôn ngữ](../../medium/2976-minimum-cost-to-convert-string-i/)

### Bài toán hỏi gì

Cần biến chuỗi `source` thành `target` cùng độ dài, từng ký tự một. Mỗi quy tắc cho phép đổi một chữ cái thành chữ cái khác với một chi phí, và có thể đổi nhiều lần liên tiếp. Tìm tổng chi phí nhỏ nhất, hoặc -1 nếu có vị trí không đổi được.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, tìm kiếm xem có chuỗi đổi nào từ `source[i]` sang `target[i]`. Có tới 10^5 vị trí, chạy Dijkstra riêng cho từng vị trí là lãng phí vì các câu hỏi lặp lại.
- **Quan sát:** chỉ có 26 chữ cái. Coi mỗi chữ cái là một **đỉnh**, mỗi quy tắc là một **cạnh có hướng có trọng số**. Chi phí đổi `a` thành `b` (qua nhiều bước) chính là **đường đi ngắn nhất** từ `a` tới `b`.
- Có rất nhiều câu hỏi nhưng chỉ 26 · 26 = 676 cặp khác nhau. Đây là dấu hiệu của **mọi cặp đường đi ngắn nhất**: tính trước một lần, rồi tra bảng.
- Với đồ thị nhỏ như vậy, **Floyd-Warshall** (26³ ≈ 17 000 phép tính) là lựa chọn gọn nhất.
- Chú ý các quy tắc trùng cặp `(u, v)`: chỉ giữ chi phí nhỏ nhất.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng ma trận kề.
- Thuật toán Floyd-Warshall: với mỗi đỉnh trung gian `k`, thử `dist[i][k] + dist[k][j]`.
- Tổng có thể lớn: dùng `long` trong C#.

### Ý tưởng và sơ đồ

Ví dụ: đổi `"aaaa"` thành `"bbbb"`, có quy tắc `a → c` giá 1 và `c → b` giá 2. Không có cạnh trực tiếp `a → b`, nhưng đi qua `c` thì được:

```mermaid
flowchart LR
    A["a"] -- "1" --> C["c"]
    C -- "2" --> B["b"]
    A -. "dist[a][b] = 3" .-> B
```

Mỗi vị trí tốn 3, tổng 12. Toàn bộ thuật toán gồm hai pha:

```mermaid
flowchart TD
    P1["Pha 1: dựng ma trận 26 x 26<br/>0 trên đường chéo, vô cực chỗ khác"] --> P2["Gán cạnh nhỏ nhất cho mỗi quy tắc"]
    P2 --> P3["Floyd-Warshall:<br/>với k, i, j: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])"]
    P3 --> P4["Pha 2: duyệt từng vị trí i"]
    P4 --> Q{"dist[source[i]][target[i]] vô cực?"}
    Q -- "Có" --> X(["Trả về -1"])
    Q -- "Không" --> S["Cộng vào tổng"] --> P4
    P4 -- "Hết chuỗi" --> R(["Trả về tổng"])
```

### Các bước giải

1. Khởi tạo `dist` 26 x 26: `dist[i][i] = 0`, còn lại vô cực.
2. Với mỗi quy tắc `(u, v, c)`, đặt `dist[u][v] = min(dist[u][v], c)`.
3. Chạy Floyd-Warshall với đỉnh trung gian ở vòng ngoài cùng.
4. Cộng `dist[source[i]][target[i]]` cho mọi `i`; gặp vô cực thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(26³ + m + n), với m số quy tắc, n độ dài chuỗi.
- **Bộ nhớ:** O(26²).

### Sau bài này bạn nên biết

- Khi số **loại** đối tượng nhỏ (26 chữ cái) mà số **truy vấn** lớn, hãy tiền xử lý mọi cặp rồi trả lời O(1).
- Floyd-Warshall phải đặt `k` ở **vòng ngoài cùng**; đặt sai thứ tự vòng lặp là lỗi kinh điển.
- Nhớ lọc cạnh trùng và dùng kiểu số đủ lớn cho tổng.

### Bài nâng cao gợi ý

- [2977. Minimum Cost to Convert String II](#p2977): cùng ý nhưng đổi cả chuỗi con, phải thêm trie và quy hoạch động.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): Floyd-Warshall mẫu mực.
- [743. Network Delay Time](#p0743): đường đi ngắn nhất từ một nguồn, dùng Dijkstra.
- [399. Evaluate Division](#p0399): "đi qua đỉnh trung gian" với phép nhân thay cho phép cộng.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Array, Graph Theory, Shortest Path, String)
- [2977. Minimum Cost to Convert String II](#p2977) (Array, Graph Theory, Shortest Path, String)
- [332. Reconstruct Itinerary](#p0332) (Array, Graph Theory, String)
- [990. Satisfiability of Equality Equations](#p0990) (Array, Graph Theory, String)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Shortest Path)

---

## <a id="p2977"></a>2977. Minimum Cost to Convert String II

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming, Graph Theory, Trie, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2977-minimum-cost-to-convert-string-ii/)

### Bài toán hỏi gì

Mở rộng của [2976. Minimum Cost to Convert String I](#p2976): mỗi quy tắc giờ đổi cả một **chuỗi con** thành một chuỗi khác cùng độ dài, với chi phí cho trước. Các thao tác được chọn phải hoặc nằm trên những đoạn rời nhau, hoặc trên **đúng cùng một đoạn**. Tìm chi phí nhỏ nhất để biến `source` thành `target`, hoặc -1.

### Cách nghĩ

- **Đọc kỹ ràng buộc về đoạn:** hai thao tác không được chồng lên nhau một phần. Hệ quả: các đoạn được biến đổi chia `source` thành những **khối liên tiếp rời nhau**. Mỗi khối hoặc là một ký tự đã khớp sẵn (chi phí 0), hoặc là một chuỗi được đổi **nguyên khối** qua một dãy quy tắc.
- **Hai bài con lộ ra:**
  1. Đổi chuỗi `u` thành chuỗi `v` qua nhiều quy tắc liên tiếp trên cùng một đoạn tốn bao nhiêu? Đó là **đường đi ngắn nhất** giữa hai đỉnh, với đỉnh là các chuỗi xuất hiện trong quy tắc. Có tối đa 200 chuỗi khác nhau, nên Floyd-Warshall (200³ = 8 triệu) là vừa.
  2. Chia `source` thành các khối thế nào cho rẻ nhất? Đó là **quy hoạch động trên tiền tố**, giống [139. Word Break](10-quy-hoach-dong.md#p0139): `dp[i]` = chi phí nhỏ nhất để xử lý xong `i` ký tự đầu.
- **Tối ưu chuyển trạng thái:** từ vị trí `i`, cần biết những `j` nào khiến `source[i..j]` và `target[i..j]` đều là chuỗi trong quy tắc. Cắt chuỗi con rồi băm thì tốn O(L) mỗi lần. Thay vào đó, đưa mọi chuỗi quy tắc vào **một trie**, gán mã số cho nút kết thúc, rồi đi song song hai con trỏ trên trie theo `source` và `target` từ `i`. Mỗi bước tiến O(1), và dừng ngay khi một con trỏ rơi khỏi trie.

### Kiến thức cần có trước

- Floyd-Warshall ([2976. Minimum Cost to Convert String I](#p2976)).
- Quy hoạch động chia chuỗi ([139. Word Break](10-quy-hoach-dong.md#p0139)).
- Trie: chèn chuỗi, đi theo từng ký tự ([208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208)).

### Ý tưởng và sơ đồ

Ví dụ `source = "abcd"`, `target = "acde"`, có quy tắc `"bcd" → "cde"` (giá 1). Vị trí 0 khớp sẵn; khối `[1..3]` đổi nguyên khối:

```mermaid
flowchart LR
    D0["dp[0] = 0"] -- "'a' = 'a', giá 0" --> D1["dp[1] = 0"]
    D1 -- "trie: 'bcd' → 'cde', giá 1" --> D4["dp[4] = 1"]
    D1 -. "'b' khác 'c', không đi từng ký tự" .-> X["dp[2] vô cực"]
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    A["Chèn mọi chuỗi original và changed vào một trie<br/>nút cuối mang mã số"] --> B["Ma trận dist k x k từ chi phí quy tắc"]
    B --> C["Floyd-Warshall trên k chuỗi"]
    C --> D["dp[0] = 0, duyệt i từ 0"]
    D --> E{"source[i] = target[i]?"}
    E -- "Có" --> F["dp[i+1] = min(dp[i+1], dp[i])"]
    E -- "Không" --> G
    F --> G["Đi trie song song từ i theo source và target"]
    G --> H{"Cả hai nút đều là chuỗi quy tắc u, v?"}
    H -- "Có" --> I["dp[j+1] = min(dp[j+1], dp[i] + dist[u][v])"]
    H -- "Một con trỏ rơi khỏi trie" --> D
    I --> G
```

### Các bước giải

1. Chèn mọi `original[e]` và `changed[e]` vào một trie; nút kết thúc giữ mã số chuỗi (chuỗi lặp lại dùng chung mã).
2. Dựng `dist` kích thước k x k, đặt cạnh nhỏ nhất cho từng quy tắc, chạy Floyd-Warshall.
3. `dp[0] = 0`. Với mỗi `i` có `dp[i]` hữu hạn: nếu ký tự khớp, cập nhật `dp[i+1]`; rồi đi trie theo `source[i..]` và `target[i..]`, cập nhật `dp[j+1]` mỗi khi cả hai con trỏ ở nút có mã.
4. Trả về `dp[n]`, hoặc -1 nếu vẫn vô cực.

### Độ phức tạp

- **Thời gian:** O(k³ + n · L), k ≤ 200 số chuỗi khác nhau, L độ dài chuỗi quy tắc dài nhất.
- **Bộ nhớ:** O(k² + tổng độ dài quy tắc + n).

### Sau bài này bạn nên biết

- Ràng buộc "rời nhau hoặc trùng hẳn" là gợi ý mạnh cho **DP chia khối**.
- Gộp hai kỹ thuật: đường đi ngắn nhất giữa các "trạng thái chuỗi" và DP trên tiền tố.
- Trie giúp duyệt mọi chuỗi quy tắc bắt đầu tại `i` mà không cắt chuỗi con; đi **song song hai trie** cho hai chuỗi.
- Chỉ cho phép đi từng ký tự khi ký tự đã khớp; đổi một ký tự đơn lẻ vẫn được, vì quy tắc độ dài 1 cũng nằm trong trie.

### Bài nâng cao gợi ý

- [139. Word Break](10-quy-hoach-dong.md#p0139): DP chia chuỗi theo từ điển, nền tảng cho bước quy hoạch động.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): luyện Floyd-Warshall.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc trie cơ bản.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, String, Trie)
- [399. Evaluate Division](#p0399) (Array, Graph Theory, Shortest Path, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, String, Trie)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, String, Trie)
- [2707. Extra Characters in a String](10-quy-hoach-dong.md#p2707) (Array, Dynamic Programming, String, Trie)

---

## <a id="p3015"></a>3015. Count the Number of Houses at a Certain Distance I

**Độ khó:** Trung bình · **Tag:** Breadth-First Search, Graph Theory, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/) · [Lời giải 4 ngôn ngữ](../../medium/3015-count-the-number-of-houses-at-a-certain-distance-i/)

### Bài toán hỏi gì

Các nhà `1..n` nằm trên một đường thẳng, mỗi nhà nối với nhà kề bằng một con đường, cộng thêm một con đường phụ nối nhà `x` với nhà `y`. Với mỗi `d` từ 1 đến `n`, đếm số cặp nhà có thứ tự mà khoảng cách ngắn nhất giữa chúng đúng bằng `d`.

### Cách nghĩ

- **Cách tổng quát:** chạy BFS từ mỗi nhà, O(n · (n + m)) = O(n²). Với `n ≤ 100` hoàn toàn ổn, nhưng có cách gọn hơn nhờ cấu trúc đặc biệt của đồ thị.
- **Câu hỏi then chốt:** đường đi ngắn nhất từ `i` tới `j` (`i < j`) trông như thế nào? Chỉ có một cạnh "lạ" (`x`, `y`), nên đường ngắn nhất hoặc:
  - đi thẳng trên đường: `j - i`;
  - đi tới `x`, nhảy sang `y`, đi tiếp tới `j`: `|i - x| + 1 + |j - y|`;
  - hoặc đi tới `y`, nhảy sang `x`, đi tới `j`: `|i - y| + 1 + |j - x|`.
- Dùng cạnh phụ hai lần không bao giờ có lợi (đi tới rồi quay về chỉ tốn thêm). Vậy khoảng cách là min của ba giá trị, tính O(1).
- Liệt kê mọi cặp `i < j`, mỗi cặp góp 2 cặp có thứ tự. Nếu `x == y`, cạnh phụ là vòng lặp tại chỗ và công thức tự trả về `j - i`.

### Kiến thức cần có trước

- Khoảng cách trên đồ thị đường thẳng: `|i - j|`.
- BFS cho đường đi ngắn nhất trên đồ thị không trọng số (để kiểm chứng công thức).
- Lập luận "một cạnh phụ dùng tối đa một lần" trên đường đi ngắn nhất.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, `x = 2`, `y = 4`: đồ thị là đường 1-2-3-4-5 thêm cạnh 2-4.

```mermaid
flowchart LR
    H1["1"] --- H2["2"] --- H3["3"] --- H4["4"] --- H5["5"]
    H2 -. "đường phụ" .- H4
```

Tính khoảng cách cặp (1, 5):

```mermaid
flowchart TD
    P["Cặp i = 1, j = 5"] --> A["Đi thẳng: 5 - 1 = 4"]
    P --> B["Qua x rồi y: |1-2| + 1 + |5-4| = 3"]
    P --> C["Qua y rồi x: |1-4| + 1 + |5-2| = 7"]
    A --> M["min = 3"]
    B --> M
    C --> M
    M --> R(["res[2] += 2"])
```

Làm vậy cho mọi cặp thu được `[10, 8, 2, 0, 0]`.

### Các bước giải

1. Tạo mảng `res` gồm `n` số 0.
2. Với mọi `1 ≤ i < j ≤ n`, tính `d = min(j - i, |i - x| + 1 + |j - y|, |i - y| + 1 + |j - x|)`.
3. Cộng 2 vào `res[d - 1]`.
4. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n²) cặp, mỗi cặp O(1).
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Khi đồ thị là "cấu trúc đơn giản + vài cạnh phụ", khoảng cách ngắn nhất thường có công thức đóng: thử mọi cách dùng cạnh phụ.
- Đề hỏi cặp **có thứ tự**: nhớ nhân đôi.
- Khi `n` lớn (phiên bản II, `n` tới 10^5), không liệt kê cặp được nữa; phải đếm theo khoảng bằng mảng hiệu (difference array).

### Bài nâng cao gợi ý

- [3017. Count the Number of Houses at a Certain Distance II](#p3017): cùng bài với `n` lớn, cần đếm bằng mảng hiệu.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): khoảng cách mọi cặp bằng Floyd-Warshall.
- [1971. Find if Path Exists in Graph](#p1971): BFS/DFS cơ bản trên đồ thị.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Graph Theory)

---

## <a id="p3017"></a>3017. Count the Number of Houses at a Certain Distance II

**Độ khó:** Khó · **Tag:** Graph Theory, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3017-count-the-number-of-houses-at-a-certain-distance-ii/)

### Bài toán hỏi gì

Có `n` ngôi nhà đánh số `1..n` nằm trên một đường thẳng, nhà kề nhau nối bằng một con đường, thêm một con đường phụ giữa nhà `x` và nhà `y`. Với mỗi `k` từ 1 đến `n`, đếm số cặp nhà có thứ tự mà khoảng cách ngắn nhất giữa chúng đúng bằng `k`. Ở bản này `n` lên tới 10^5.

### Cách nghĩ

- **Ngây thơ:** BFS từ mọi nhà, tổng O(n²). Đó là cách của bản I ([3015. Count the Number of Houses at a Certain Distance I](#p3015)) với `n` nhỏ, ở đây quá chậm.
- **Nhìn hình dạng đồ thị:** giả sử `x < y`. Nếu `y - x <= 1` thì con đường phụ vô dụng, đáp án là của đường thẳng: `2 * (n - k)`. Còn lại, đồ thị là **một chu trình** gồm các nhà `x..y` (độ dài `L = y - x + 1`), với **đuôi trái** `1..x-1` treo ở `x` và **đuôi phải** `y+1..n` treo ở `y`.
- **Câu hỏi đúng:** từ một nhà `i`, các nhà ở khoảng cách 1, 2, 3, ... trông thế nào? Mỗi hướng đi (sang trái dọc đuôi, vòng chu trình theo chiều này, chiều kia, ...) cho đúng **một nhà ở mỗi khoảng cách liên tiếp**. Nghĩa là tập khoảng cách từ `i` là hợp của vài **đoạn liên tiếp** `[a, b]`, mỗi đoạn góp "1 nhà cho mỗi khoảng cách trong đoạn".
- Cộng "1 cho cả đoạn" là việc của **mảng hiệu (difference array)**: O(1) mỗi đoạn, cuối cùng cộng dồn một lần. Mỗi nhà chỉ có tối đa 6 đoạn, nên tổng O(n).
- Phần khó còn lại chỉ là liệt kê đúng các đoạn cho ba vị trí của `i`: trên đuôi trái, trên chu trình, trên đuôi phải.

### Kiến thức cần có trước

- BFS và khoảng cách ngắn nhất trên đồ thị không trọng số.
- Khoảng cách trên một chu trình: từ một đỉnh, hai cung có độ dài `floor(L/2)` và `floor((L-1)/2)`.
- Mảng hiệu để cộng trên đoạn ([1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109)).

### Ý tưởng và sơ đồ

Hình dạng đồ thị khi `y - x >= 2`:

```mermaid
flowchart LR
    T1["Đuôi trái<br/>1 .. x-1"] --- X["x"]
    X --- P["x+1 .. y-1<br/>(cung trên đường thẳng)"]
    P --- Y["y"]
    X -- "đường phụ" --- Y
    Y --- T2["Đuôi phải<br/>y+1 .. n"]
```

Các đoạn khoảng cách cho từng vị trí của nhà nguồn `i` (đặt `a1 = floor(L/2)`, `a2 = floor((L-1)/2)`):

```mermaid
flowchart TD
    I{"Nhà i nằm ở đâu?"}
    I -- "i < x, t = x - i" --> A["[1, i-1] phía trái i<br/>[1, t-1] giữa i và x<br/>[t, t] chính x<br/>[t+1, t+a1] và [t+1, t+a2] hai cung<br/>[t+2, t+1+n-y] đuôi phải qua đường phụ"]
    I -- "x ≤ i ≤ y" --> B["[1, a1] và [1, a2] hai cung<br/>dx = min(i-x, y-i+1)<br/>dy = min(y-i, i-x+1)<br/>[dx+1, dx+x-1] đuôi trái<br/>[dy+1, dy+n-y] đuôi phải"]
    I -- "i > y, t = i - y" --> C["Đối xứng với trường hợp đầu<br/>đuôi trái thành [t+2, t+x]"]
    A --> D["Cộng từng đoạn vào mảng hiệu"]
    B --> D
    C --> D
    D --> R(["Cộng dồn: kết quả[k]"])
```

Ví dụ `n = 5, x = 2, y = 4` (chu trình 2-3-4, `L = 3`, `a1 = a2 = 1`). Nhà 1: `t = 1`, các đoạn `[1,1]` (nhà 2), `[2,2]` hai lần (nhà 3 và 4), `[3,3]` (nhà 5). Cộng cho cả năm nhà ra `[10, 8, 2, 0, 0]`.

Lưu ý: tính khoảng cách từ mọi nguồn nghĩa là mỗi cặp có thứ tự được đếm đúng một lần, khớp với yêu cầu đếm cặp có thứ tự.

### Các bước giải

1. Đổi chỗ để `x <= y`; nếu `y - x <= 1` trả về `2 * (n - k)` cho mọi `k`.
2. Tạo mảng hiệu `diff` kích thước `n + 2`; hàm `add(a, b)` bỏ qua đoạn rỗng.
3. Với mỗi nhà `i`, gọi `add` cho các đoạn ứng với vị trí của `i` như sơ đồ.
4. Cộng dồn `diff[1..n]` thành kết quả (dùng số 64 bit vì có thể tới khoảng 10^10).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nhà một số hằng đoạn.
- **Bộ nhớ:** O(n) cho mảng hiệu.

### Sau bài này bạn nên biết

- Khi đồ thị có cấu trúc đặc biệt (đường thẳng + một cạnh), hãy **vẽ hình dạng** của nó (chu trình + hai đuôi) trước khi nghĩ thuật toán đồ thị tổng quát.
- "Mỗi hướng đi góp một đỉnh cho mỗi khoảng cách" biến bài đếm khoảng cách thành bài **cộng trên đoạn**.
- Mẹo kiểm tra: tổng mọi phần tử của kết quả phải là `n(n-1)`. Viết thêm một BFS vét cạn để đối chiếu với `n` nhỏ là cách bắt lỗi lệch một rất hiệu quả.
- Trường hợp `x == y` hoặc `y = x + 1` phải tách riêng, nếu không công thức đuôi phải sẽ lệch một đơn vị.

### Bài nâng cao gợi ý

- [3015. Count the Number of Houses at a Certain Distance I](#p3015): cùng bài với `n` nhỏ, giải bằng BFS hoặc công thức trực tiếp.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): mảng hiệu ở dạng thuần.
- [1162. As Far from Land as Possible](#p1162): khoảng cách BFS nhiều nguồn trên lưới.

### Bài liên quan (cùng tag)

- [3015. Count the Number of Houses at a Certain Distance I](#p3015) (Graph Theory, Prefix Sum)
- [133. Clone Graph](#p0133) (Graph Theory)
- [207. Course Schedule](#p0207) (Graph Theory)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Prefix Sum)
- [210. Course Schedule II](#p0210) (Graph Theory)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Prefix Sum)

---

## <a id="p3067"></a>3067. Count Pairs of Connectable Servers in a Weighted Tree Network

**Độ khó:** Trung bình · **Tag:** Array, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/) · [Lời giải 4 ngôn ngữ](../../medium/3067-count-pairs-of-connectable-servers-in-a-weighted-tree-network/)

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh và số `signalSpeed`. Với mỗi đỉnh `c`, đếm số cặp đỉnh khác `a`, `b` sao cho khoảng cách từ `c` tới mỗi đỉnh đều chia hết cho `signalSpeed`, và đường đi từ `c` tới `a` và tới `b` không dùng chung cạnh nào.

### Cách nghĩ

- **"Không dùng chung cạnh" nghĩa là gì?** Trong cây, đường từ `c` tới `a` và tới `b` tách nhau ngay tại `c` khi và chỉ khi `a` và `b` nằm ở **hai nhánh khác nhau** của `c` (hai cây con treo dưới hai đỉnh kề khác nhau của `c`).
- **Ngây thơ:** với mỗi `c`, xét mọi cặp `(a, b)` và kiểm tra: O(n³) hoặc tệ hơn.
- **Đếm theo nhánh:** cố định `c`. Với mỗi nhánh, chạy DFS để đếm số đỉnh "tốt" (khoảng cách chia hết). Nếu các nhánh có số đỉnh tốt `k1, k2, ..., kd` thì số cặp là tổng `ki × kj` với `i < j`.
- **Cộng dồn thay vì hai vòng lặp:** duyệt từng nhánh, giữ `seen` là tổng số đỉnh tốt của các nhánh trước; nhánh mới với `k` đỉnh tạo thêm `seen × k` cặp, rồi `seen += k`.
- Mỗi `c` tốn O(n) để duyệt toàn cây, tổng O(n²) với n ≤ 1000 là ổn.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề có trọng số; DFS mang theo khoảng cách từ gốc.
- Đếm cặp giữa các nhóm bằng tổng cộng dồn (tránh O(d²)).
- DFS bằng ngăn xếp tường minh để tránh tràn đệ quy khi cây là một chuỗi dài.

### Ý tưởng và sơ đồ

Ví dụ thứ hai với `signalSpeed = 3`, tâm `c = 0`. Đỉnh 0 có hai nhánh: qua đỉnh 6 (cạnh 3) và qua đỉnh 3 (cạnh 1).

```mermaid
flowchart TD
    C["Tâm 0"] -- "3" --> N6["6: d = 3, tốt"]
    N6 -- "3" --> N5["5: d = 6, tốt"]
    C -- "1" --> N3["3: d = 1"]
    N3 -- "7" --> N2["2: d = 8"]
    N3 -- "6" --> N1["1: d = 7"]
    N3 -- "2" --> N4["4: d = 3, tốt"]
```

Nhánh 6 có 2 đỉnh tốt, nhánh 3 có 1 đỉnh tốt, nên đỉnh 0 có `2 × 1 = 2` cặp.

Cộng dồn qua các nhánh:

```mermaid
flowchart LR
    S["seen = 0, ans = 0"] --> B1["Nhánh 6: k = 2<br/>ans += 0 × 2, seen = 2"]
    B1 --> B2["Nhánh 3: k = 1<br/>ans += 2 × 1, seen = 3"]
    B2 --> R(["ans[0] = 2"])
```

### Các bước giải

1. Dựng danh sách kề `(đỉnh kề, trọng số)`.
2. Với mỗi đỉnh `c`: đặt `seen = 0`.
3. Với mỗi cạnh `(c, v, w)`: DFS từ `v` (không quay về `c`) với khoảng cách ban đầu `w`, đếm số đỉnh có khoảng cách chia hết cho `signalSpeed` thành `k`.
4. `ans[c] += seen * k`, `seen += k`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi tâm duyệt toàn bộ cây một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và ngăn xếp DFS.

### Sau bài này bạn nên biết

- Trong cây, "hai đường đi từ `c` không chung cạnh" tương đương "hai đỉnh thuộc hai nhánh khác nhau của `c`".
- Mẫu đếm cặp giữa các nhóm: `Σ ki·kj = cộng dồn seen × k`, hoặc `((Σk)² - Σk²) / 2`.
- Với n nhỏ, "lấy từng đỉnh làm gốc" là cách đơn giản và đủ nhanh; với n lớn cần kỹ thuật đổi gốc (rerooting).

### Bài nâng cao gợi ý

- [2049. Count Nodes With the Highest Score](#p2049): tích kích thước các nhánh khi bỏ một đỉnh.
- [834. Sum of Distances in Tree](#p0834): tính đại lượng cho mọi đỉnh bằng kỹ thuật đổi gốc trong O(n).
- [2867. Count Valid Paths in a Tree](#p2867): đếm đường đi qua một đỉnh bằng cách ghép các nhánh.

### Bài liên quan (cùng tag)

- [690. Employee Importance](#p0690) (Array, Depth-First Search, Tree)
- [1110. Delete Nodes And Return Forest](13-cay-nhi-phan.md#p1110) (Array, Depth-First Search, Tree)
- [1766. Tree of Coprimes](13-cay-nhi-phan.md#p1766) (Array, Depth-First Search, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Tree)
- [1932. Merge BSTs to Create Single BST](13-cay-nhi-phan.md#p1932) (Array, Depth-First Search, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Tree)

---

## <a id="p3112"></a>3112. Minimum Time to Visit Disappearing Nodes

**Độ khó:** Trung bình · **Tag:** Array, Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/3112-minimum-time-to-visit-disappearing-nodes/)

### Bài toán hỏi gì

Bắt đầu ở đỉnh 0 tại thời điểm 0 trên một đồ thị vô hướng có trọng số. Mỗi đỉnh **biến mất** tại thời điểm `disappear[i]`, nên chỉ được có mặt ở đó **trước** thời điểm ấy. Với mỗi đỉnh, tìm thời điểm sớm nhất có thể tới, hoặc `-1` nếu không bao giờ tới được.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi và kiểm tra hạn của từng đỉnh trên đường. Số đường đi bùng nổ.
- **Câu hỏi then chốt:** tới một đỉnh **sớm hơn** có bao giờ tệ hơn tới muộn hơn không? Không. Từ lần tới sớm hơn ta làm được mọi thứ lần tới muộn làm được, và các hạn chót còn dễ đáp ứng hơn. Vậy "thời điểm sớm nhất" chính là khoảng cách ngắn nhất, chỉ thêm một luật lọc.
- **Luật lọc:** khi nới cạnh `u → v` cho ra thời điểm `d + w`, nếu `d + w >= disappear[v]` thì đỉnh `v` đã biến mất, bỏ cạnh này.
- Trọng số không âm, nên **Dijkstra** với hàng đợi ưu tiên là lựa chọn tự nhiên. Tính chất "đỉnh được lấy ra lần đầu thì thời gian là cuối cùng" vẫn giữ nguyên, vì luật lọc chỉ loại bỏ bớt các lần tới, không thay đổi thứ tự.

### Kiến thức cần có trước

- Thuật toán Dijkstra với heap, như trong [743. Network Delay Time](#p0743).
- Danh sách kề cho đồ thị có cạnh lặp và cạnh khuyên.
- Kỹ thuật "lazy deletion": bỏ qua phần tử cũ khi lấy ra khỏi heap.

### Ý tưởng và sơ đồ

Ví dụ 3 đỉnh, cạnh `0-1 (2)`, `1-2 (1)`, `0-2 (4)`, `disappear = [1, 3, 5]`:

```mermaid
flowchart LR
    S["Lấy 0 tại t = 0"] --> A["Tới 1 lúc 2: 2 nhỏ hơn 3, nhận<br/>Tới 2 lúc 4: 4 nhỏ hơn 5, nhận"]
    A --> B["Lấy 1 tại t = 2<br/>Tới 2 lúc 3: tốt hơn 4, cập nhật"]
    B --> C["Lấy 2 tại t = 3"]
    C --> R(["Kết quả [0, 2, 3]"])
```

Nếu `disappear = [1, 1, 5]` thì tới đỉnh 1 lúc 2 bị loại (2 không nhỏ hơn 1), đỉnh 1 thành `-1`, đỉnh 2 chỉ tới được qua cạnh trực tiếp lúc 4.

```mermaid
flowchart TD
    P["Lấy (d, u) nhỏ nhất khỏi heap"] --> Q{"u đã chốt?"}
    Q -- "Rồi" --> P
    Q -- "Chưa" --> F["dist[u] = d"]
    F --> E["Với mỗi cạnh u-v trọng số w:<br/>nd = d + w"]
    E --> C{"nd nhỏ hơn disappear[v]<br/>và nhỏ hơn best[v]?"}
    C -- "Có" --> PUSH["best[v] = nd, đẩy (nd, v)"] --> P
    C -- "Không" --> P
```

### Các bước giải

1. Dựng danh sách kề hai chiều từ các cạnh.
2. `dist` toàn `-1`, `best` toàn vô cực, `best[0] = 0`, đẩy `(0, 0)` vào heap.
3. Lặp: lấy đỉnh có thời gian nhỏ nhất; nếu đã chốt thì bỏ qua; nếu chưa thì chốt `dist[u] = d`.
4. Nới các cạnh kề theo luật lọc ở trên.
5. Trả về `dist`.

### Độ phức tạp

- **Thời gian:** O((n + m) log m) với heap.
- **Bộ nhớ:** O(n + m).

### Sau bài này bạn nên biết

- Khi có ràng buộc "phải tới trước hạn", hãy kiểm tra tính **đơn điệu**: tới sớm hơn có luôn tốt hơn không? Nếu có, chỉ cần thêm một điều kiện lọc vào Dijkstra.
- So sánh là **nhỏ hơn hẳn**: tới đúng lúc đỉnh biến mất là không hợp lệ.
- JavaScript không có heap sẵn, phải tự cài; C# có `PriorityQueue<TElement, TPriority>`.

### Bài nâng cao gợi ý

- [743. Network Delay Time](#p0743): Dijkstra cơ bản.
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577): Dijkstra với ràng buộc thời gian trên lưới, phải chờ để vào ô.
- [1976. Number of Ways to Arrive at Destination](#p1976): Dijkstra kèm đếm số đường đi ngắn nhất.
- [1631. Path With Minimum Effort](#p1631): biến thể Dijkstra với hàm chi phí khác tổng.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2662. Minimum Cost of a Path With Special Roads](#p2662) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3123"></a>3123. Find Edges in Shortest Paths

**Độ khó:** Khó · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/find-edges-in-shortest-paths/) · [Lời giải 4 ngôn ngữ](../../hard/3123-find-edges-in-shortest-paths/)

### Bài toán hỏi gì

Cho đồ thị vô hướng có trọng số dương với `n` đỉnh. Với từng cạnh, xác định xem nó có nằm trên **ít nhất một** đường đi ngắn nhất từ đỉnh 0 tới đỉnh `n - 1` hay không. Trả về mảng boolean theo thứ tự cạnh.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi ngắn nhất rồi đánh dấu cạnh. Số đường ngắn nhất có thể tăng theo hàm mũ, không khả thi.
- Cách khác: bỏ từng cạnh rồi chạy lại Dijkstra, xem khoảng cách có đổi không. Cách này sai về ý nghĩa (cạnh có thể nằm trên một đường ngắn nhất dù bỏ đi vẫn còn đường khác) và cũng chậm: O(m · m log n).
- **Câu hỏi then chốt:** một cạnh `(a, b, w)` nằm trên đường ngắn nhất khi nào? Khi đi "ngắn nhất từ 0 tới a, qua cạnh, rồi ngắn nhất từ b tới n-1" có tổng **đúng bằng** khoảng cách ngắn nhất `D`. Đây là điều kiện cần và đủ, vì bất kỳ đường ngắn nhất nào đi qua cạnh cũng phải dùng đoạn ngắn nhất ở hai phía.
- Hai đoạn đó là **khoảng cách từ một nguồn cố định**: từ đỉnh 0, và từ đỉnh `n - 1` (đồ thị vô hướng nên "từ b tới n-1" bằng "từ n-1 tới b"). Hai lần Dijkstra cho ta mọi thứ, sau đó mỗi cạnh kiểm tra O(1).

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên (heap).
- Danh sách kề cho đồ thị vô hướng.
- Bài nền: [743. Network Delay Time](#p0743) (Dijkstra cơ bản).

### Ý tưởng và sơ đồ

Sơ đồ kiểm tra một cạnh, xét cả hai chiều vì cạnh vô hướng:

```mermaid
flowchart LR
    S(["Đỉnh 0"]) -- "d0[a]" --> A["a"]
    A -- "w" --> B["b"]
    B -- "dn[b]" --> T(["Đỉnh n-1"])
```

```mermaid
flowchart TD
    E["Cạnh (a, b, w)"] --> R{"n-1 đến được từ 0?"}
    R -- "Không" --> F(["false cho mọi cạnh"])
    R -- "Có" --> X{"d0[a] + w + dn[b] = D<br/>hoặc d0[b] + w + dn[a] = D?"}
    X -- "Có" --> Y(["true"])
    X -- "Không" --> N(["false"])
```

Ví dụ nhỏ: 4 đỉnh, cạnh `2-0 (1)`, `0-1 (1)`, `0-3 (4)`, `3-2 (2)`. Ta có `d0 = [0, 1, 1, 3]`, `dn = [3, 4, 2, 0]`, `D = 3`. Cạnh `2-0`: `d0[0] + 1 + dn[2] = 0 + 1 + 2 = 3`, đúng. Cạnh `0-1`: `0 + 1 + 4 = 5`, sai. Cạnh `0-3`: `0 + 4 + 0 = 4`, sai. Cạnh `3-2`: `d0[2] + 2 + dn[3] = 1 + 2 + 0 = 3`, đúng.

### Các bước giải

1. Xây danh sách kề, thêm cạnh theo cả hai chiều.
2. Chạy Dijkstra từ 0 được `d0`, từ `n - 1` được `dn`; đặt `D = d0[n - 1]`.
3. Nếu `D` là vô cùng (không tới được), trả về toàn `false`.
4. Với mỗi cạnh `(a, b, w)`, kết quả là `d0[a] + w + dn[b] == D` hoặc `d0[b] + w + dn[a] == D`.

### Độ phức tạp

- **Thời gian:** O((n + m) log n) cho hai lần Dijkstra, cộng O(m) để kiểm tra cạnh.
- **Bộ nhớ:** O(n + m) cho danh sách kề, heap và hai mảng khoảng cách.

### Sau bài này bạn nên biết

- Mẹo **Dijkstra hai đầu**: muốn biết một đỉnh/cạnh có nằm trên đường ngắn nhất không, tính khoảng cách từ nguồn và từ đích rồi ghép lại.
- Tổng khoảng cách có thể vượt 32 bit (5·10^4 cạnh nhân trọng số 10^5): dùng `long` trong C#. Cẩn thận cộng với giá trị "vô cùng" gây tràn số; hãy kiểm tra trước khi cộng.
- Kiểm tra cả hai hướng của cạnh vô hướng.
- Trường hợp đích không tới được phải xử lý riêng, nếu không "vô cùng = vô cùng" có thể cho kết quả sai.

### Bài nâng cao gợi ý

- [1976. Number of Ways to Arrive at Destination](#p1976): đếm số đường ngắn nhất, Dijkstra kèm đếm.
- [2203. Minimum Weighted Subgraph With the Required Paths](#p2203): chạy Dijkstra từ ba nguồn rồi ghép tại một đỉnh chung.
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](#p1334): khoảng cách ngắn nhất giữa mọi cặp đỉnh.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Depth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3203"></a>3203. Find Minimum Diameter After Merging Two Trees

**Độ khó:** Khó · **Tag:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/) · [Lời giải 4 ngôn ngữ](../../hard/3203-find-minimum-diameter-after-merging-two-trees/)

### Bài toán hỏi gì

Có hai cây rời nhau, cho dưới dạng danh sách cạnh. Ta được nối thêm đúng một cạnh giữa một đỉnh của cây thứ nhất và một đỉnh của cây thứ hai. Hãy chọn cạnh nối sao cho **đường kính** (đường đi dài nhất, tính theo số cạnh) của cây gộp nhỏ nhất, và trả về giá trị đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đỉnh `(u, v)` rồi tính lại đường kính: O(n·m·(n + m)), không khả thi với 10^5 đỉnh.
- **Phân loại đường đi dài nhất sau khi nối:**
  - Nằm gọn trong cây 1: dài `d1`, không cạnh nối nào thay đổi được.
  - Nằm gọn trong cây 2: dài `d2`, tương tự.
  - **Đi qua cạnh mới:** đi từ đỉnh xa nhất của cây 1 tới `u`, qua cạnh mới, rồi từ `v` tới đỉnh xa nhất của cây 2. Độ dài `ecc1(u) + 1 + ecc2(v)`, với `ecc` là khoảng cách tới đỉnh xa nhất trong cây của nó (độ lệch tâm).
- Hai số hạng `ecc1(u)` và `ecc2(v)` **độc lập** nhau, nên chỉ cần mỗi bên chọn đỉnh có độ lệch tâm nhỏ nhất: chính là **tâm cây**, với độ lệch tâm bằng **bán kính** `ceil(d / 2)`.
- Không cần tìm tâm cụ thể, chỉ cần đường kính: `đáp án = max(d1, d2, ceil(d1/2) + ceil(d2/2) + 1)`.
- Đường kính cây tính bằng mẹo **hai lần BFS**: BFS từ đỉnh bất kỳ, đỉnh xa nhất `a` là một đầu của một đường kính; BFS lần hai từ `a`, khoảng cách xa nhất là đường kính.

### Kiến thức cần có trước

- BFS trên đồ thị dạng danh sách kề.
- Đường kính của cây nhị phân: [543. Diameter of Binary Tree](13-cay-nhi-phan.md#p0543).
- Tâm cây và bán kính, liên quan [310. Minimum Height Trees](#p0310).

### Ý tưởng và sơ đồ

Ba loại đường đi dài nhất sau khi nối:

```mermaid
flowchart TD
    Q{"Đường dài nhất<br/>đi qua cạnh mới?"} -- "Không, trong cây 1" --> A["Độ dài d1"]
    Q -- "Không, trong cây 2" --> B["Độ dài d2"]
    Q -- "Có" --> C["ecc1(u) + 1 + ecc2(v)"]
    C --> D["Chọn u, v là tâm<br/>ecc = ceil(d / 2)"]
    A --> R(["Đáp án = max của ba giá trị"])
    B --> R
    D --> R
```

Mẹo hai lần BFS để tìm đường kính, ví dụ cây đường thẳng `0 - 1 - 2 - 3`:

```mermaid
flowchart LR
    S["BFS từ đỉnh 0"] --> A["Đỉnh xa nhất: 3"]
    A --> T["BFS từ đỉnh 3"]
    T --> D["Xa nhất: đỉnh 0, khoảng cách 3"]
    D --> R(["Đường kính = 3, bán kính = 2"])
```

Ví dụ hai cây đường thẳng 4 đỉnh: `d1 = d2 = 3`, bán kính mỗi cây là 2, nối hai tâm cho đường dài `2 + 1 + 2 = 5 > 3`, nên đáp án 5. Nếu cây 2 chỉ có một đỉnh (`d2 = 0`) và cây 1 là đường thẳng 7 đỉnh (`d1 = 6`), đường qua cạnh mới chỉ dài `3 + 1 + 0 = 4`, đáp án vẫn là `d1 = 6`.

Vì sao BFS từ đỉnh bất kỳ lại chạm tới đầu đường kính? Giả sử đường kính là `x...y` và BFS từ `s` cho đỉnh xa nhất `a` không phải đầu mút nào. Ghép đường từ `a` qua chỗ gặp đường kính rồi tới đầu xa hơn sẽ cho đường dài ít nhất bằng đường kính, nên `a` cũng là đầu của một đường kính. Đây là tính chất chỉ đúng trên **cây** (không có chu trình).

### Các bước giải

1. Với mỗi cây, số đỉnh là `số cạnh + 1` (cây không cạnh có một đỉnh); dựng danh sách kề.
2. BFS từ đỉnh 0, lấy đỉnh xa nhất `a`.
3. BFS từ `a`, khoảng cách lớn nhất là đường kính `d`.
4. Trả về `max(d1, d2, (d1 + 1) / 2 + (d2 + 1) / 2 + 1)` với phép chia nguyên.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi cây hai lần BFS.
- **Bộ nhớ:** O(n + m) cho danh sách kề và hàng đợi.

### Sau bài này bạn nên biết

- Khi đáp án là "max của nhiều loại đường đi", hãy **phân loại** đường đi theo việc nó có dùng phần mới hay không.
- Bán kính cây luôn bằng `ceil(đường kính / 2)`; tâm nằm ở giữa đường kính.
- Mẹo hai lần BFS/DFS tìm đường kính chỉ đúng với cây có trọng số không âm, không dùng cho đồ thị tổng quát.
- Dùng BFS lặp (hàng đợi) thay vì DFS đệ quy để tránh tràn ngăn xếp với cây sâu 10^5 đỉnh.
- Đừng quên trường hợp cây chỉ một đỉnh (danh sách cạnh rỗng).

### Bài nâng cao gợi ý

- [310. Minimum Height Trees](#p0310): tìm chính các tâm của cây, phần cốt lõi của lập luận ở đây.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): đường kính cây với ràng buộc trên nhãn, tính bằng DFS hai nhánh dài nhất.
- [1617. Count Subtrees With Max Distance Between Cities](#p1617): đếm cây con theo đường kính, dùng lại mẹo tính đường kính nhiều lần.

### Bài liên quan (cùng tag)

- [1361. Validate Binary Tree Nodes](#p1361) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [1377. Frog Position After T Seconds](#p1377) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2368. Reachable Nodes With Restrictions](#p2368) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2467. Most Profitable Path in a Tree](#p2467) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [2477. Minimum Fuel Cost to Report to the Capital](#p2477) (Breadth-First Search, Depth-First Search, Graph Theory, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p3241"></a>3241. Time Taken to Mark All Nodes

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/time-taken-to-mark-all-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/3241-time-taken-to-mark-all-nodes/)

### Bài toán hỏi gì

Cho một cây. Đánh dấu một nút ở thời điểm 0; từ đó dấu lan sang hàng xóm: nút số lẻ được đánh dấu sau hàng xóm 1 đơn vị thời gian, nút số chẵn sau 2 đơn vị. Với **mỗi** nút làm điểm bắt đầu, cho biết lúc nào toàn bộ cây được đánh dấu.

### Cách nghĩ

- **Mô hình hóa:** dấu lan như đường đi ngắn nhất, trong đó **đi vào** nút `v` tốn `1` nếu `v` lẻ, `2` nếu `v` chẵn. Trên cây đường đi giữa hai nút là duy nhất, nên thời điểm nút `u` được đánh dấu chính là tổng chi phí trên đường từ gốc tới `u`. Đáp án cho điểm bắt đầu `s` là **khoảng cách có trọng số xa nhất** từ `s`.
- **Ngây thơ:** chạy DFS từ mỗi nút: O(n²), quá chậm với n tới 10^5.
- **Câu hỏi then chốt:** khi đổi gốc từ cha `p` sang con `c`, thông tin nào thay đổi? Từ `c`, đường xa nhất hoặc **đi xuống** trong cây con của `c`, hoặc **đi lên** qua `p` rồi tới phần còn lại. Đây chính là kỹ thuật **đổi gốc (rerooting)**: hai lượt DFS.
  - Lượt xuống: `down[u]` = đường xa nhất đi xuống từ `u`.
  - Lượt lên: `up[c]` = đường xa nhất bắt đầu từ `c` mà bước đầu tiên đi lên `p`: `cost(p) + max(up[p], đường xuống tốt nhất của p không đi qua c)`.
- Chi tiết khó: "đường xuống tốt nhất của `p` không đi qua `c`". Nếu đường tốt nhất của `p` chính là đi qua `c`, ta phải dùng **đường tốt thứ hai**. Vì vậy mỗi nút lưu hai giá trị lớn nhất và con nào cho giá trị lớn nhất.
- Lưu ý chi phí không đối xứng: đi từ `u` sang `v` tốn `cost(v)`, đi ngược lại tốn `cost(u)`. Công thức trên đã tính đúng chiều.

### Kiến thức cần có trước

- DFS trên cây, thứ tự hậu tự (con trước cha).
- Đường kính cây, chiều cao cây.
- Ý tưởng đổi gốc ([310. Minimum Height Trees](#p0310), [834. Sum of Distances in Tree](#p0834)).

### Ý tưởng và sơ đồ

Ví dụ cây `0-1`, `0-2` (nút 1 lẻ tốn 1, nút 0 và 2 chẵn tốn 2):

```mermaid
flowchart TD
    N0["Nút 0<br/>down = max(1, 2) = 2<br/>đáp án 2"] --> N1["Nút 1 (lẻ)<br/>up = cost(0) + max(0, 2) = 4<br/>đáp án 4"]
    N0 --> N2["Nút 2 (chẵn)<br/>up = cost(0) + max(0, 1) = 3<br/>đáp án 3"]
```

Từ nút 1, đường tốt nhất của nút 0 lại không đi qua nút 1 (nó đi xuống nút 2, giá trị 2). Từ nút 2, đường tốt nhất của nút 0 đi qua chính nút 2, nên phải dùng giá trị tốt thứ hai (đi xuống nút 1, giá trị 1).

Luồng tính toán hai lượt:

```mermaid
flowchart LR
    A["DFS lặp từ nút 0<br/>lấy thứ tự và cha"] --> B["Duyệt ngược thứ tự<br/>cập nhật best1, best2, bestChild<br/>của cha"]
    B --> C["Duyệt xuôi thứ tự<br/>up[con] = cost(cha) + max(up[cha], best khác con)"]
    C --> D(["Đáp án u = max(best1[u], up[u])"])
```

### Các bước giải

1. Dựng danh sách kề; DFS bằng ngăn xếp từ nút 0 để có thứ tự duyệt và mảng cha.
2. Duyệt ngược thứ tự: với nút `u` có cha `p`, giá trị `cost(u) + best1[u]` được dùng để cập nhật `best1[p]`, `best2[p]`, `bestChild[p]`.
3. Duyệt xuôi thứ tự: với mỗi con `v` của `u`, lấy `other = best2[u]` nếu `v` là `bestChild[u]`, ngược lại `best1[u]`; đặt `up[v] = cost(u) + max(up[u], other)`.
4. Đáp án của `u` là `max(best1[u], up[u])`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt tuyến tính.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng.

### Sau bài này bạn nên biết

- **Đổi gốc** là công cụ chuẩn khi đề hỏi "với mỗi nút làm gốc": một lượt xuống tính thông tin cây con, một lượt lên tính thông tin phần còn lại.
- Khi cần "giá trị tốt nhất **trừ** một con", hãy giữ **top 2** cùng chỉ số của top 1.
- Dùng DFS lặp (ngăn xếp) để tránh tràn ngăn xếp đệ quy với cây sâu 10^5.
- Trọng số đặt trên **đỉnh đích** thay vì trên cạnh làm cho khoảng cách không đối xứng; cẩn thận chiều đi.

### Bài nâng cao gợi ý

- [834. Sum of Distances in Tree](#p0834): bài đổi gốc kinh điển, tổng khoảng cách thay vì khoảng cách lớn nhất.
- [310. Minimum Height Trees](#p0310): tìm gốc làm chiều cao cây nhỏ nhất, có thể giải bằng đổi gốc.
- [2858. Minimum Edge Reversals So Every Node Is Reachable](#p2858): đổi gốc với chi phí phụ thuộc chiều cạnh, giống ở đây chi phí phụ thuộc chiều đi.

### Bài liên quan (cùng tag)

- [834. Sum of Distances in Tree](#p0834) (DP on Trees, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (DP on Trees, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](13-cay-nhi-phan.md#p1372) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3243"></a>3243. Shortest Distance After Road Addition Queries I

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/) · [Lời giải 4 ngôn ngữ](../../medium/3243-shortest-distance-after-road-addition-queries-i/)

### Bài toán hỏi gì

Có `n` thành phố đánh số `0..n-1`, ban đầu chỉ có đường một chiều từ `i` sang `i + 1`. Lần lượt thêm các con đường một chiều mới; sau mỗi lần thêm, cho biết đường đi ngắn nhất (số con đường) từ thành phố 0 tới thành phố `n - 1`.

### Cách nghĩ

- Mọi con đường dài như nhau, nên "ngắn nhất" là **ít cạnh nhất**: đúng sở trường của **BFS**.
- Giới hạn nhỏ: `n` và số truy vấn đều tối đa 500. Một lần BFS tốn O(n + số cạnh) ≈ 1000 bước; làm lại sau mỗi truy vấn tổng cộng chỉ khoảng 500 000 bước. Không cần gì phức tạp hơn.
- Bài này là bước đệm cho phiên bản khó ([3244. Shortest Distance After Road Addition Queries II](#p3244)) nơi giới hạn lên 10^5 và BFS lặp lại không còn đủ. Khi gặp cặp bài I/II, hãy giải bản I bằng cách đơn giản nhất **đúng**, rồi hỏi: bản II có thêm điều kiện đặc biệt nào?
- Một cách khác cũng hợp lý: vì mọi cạnh đi từ số nhỏ sang số lớn, đồ thị là DAG theo thứ tự `0..n-1`, nên có thể làm quy hoạch động theo thứ tự đó. BFS dễ viết hơn và đủ nhanh.

### Kiến thức cần có trước

- BFS trên đồ thị không trọng số cho khoảng cách ngắn nhất.
- Danh sách kề.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, thêm lần lượt `2 → 4`, `0 → 2`, `0 → 4`:

```mermaid
flowchart LR
    Q1["Thêm 2 → 4<br/>0 → 1 → 2 → 4<br/>độ dài 3"] --> Q2["Thêm 0 → 2<br/>0 → 2 → 4<br/>độ dài 2"]
    Q2 --> Q3["Thêm 0 → 4<br/>0 → 4<br/>độ dài 1"]
    Q3 --> R(["Kết quả [3, 2, 1]"])
```

Một lần BFS:

```mermaid
flowchart TD
    S["dist[0] = 0, hàng đợi = [0]"] --> P{"Hàng đợi rỗng?"}
    P -- "Có" --> E(["Trả dist[n-1]"])
    P -- "Không" --> X["Lấy x ra"]
    X --> T{"x == n - 1?"}
    T -- "Có" --> E
    T -- "Không" --> Y["Với mỗi y kề x chưa thăm:<br/>dist[y] = dist[x] + 1, đẩy y"]
    Y --> P
```

### Các bước giải

1. Khởi tạo danh sách kề với cạnh `i → i + 1`.
2. Với mỗi truy vấn `(u, v)`: thêm `v` vào danh sách kề của `u`.
3. Chạy BFS từ 0, dừng sớm khi lấy ra `n - 1`.
4. Ghi `dist[n - 1]` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(q·(n + q)), mỗi truy vấn một lần BFS trên đồ thị có `n - 1 + q` cạnh.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- Đồ thị không trọng số + "ít bước nhất" ⇒ BFS.
- Luôn nhìn giới hạn trước khi tối ưu: với n, q ≤ 500, giải pháp "làm lại từ đầu" là lựa chọn đúng.
- Đồ thị mà mọi cạnh đi "về phía trước" là DAG; có thể thay BFS bằng quy hoạch động theo thứ tự đỉnh.

### Bài nâng cao gợi ý

- [3244. Shortest Distance After Road Addition Queries II](#p3244): cùng bài với giới hạn lớn, các con đường không cắt nhau.
- [1129. Shortest Path with Alternating Colors](#p1129): BFS với trạng thái mở rộng.
- [743. Network Delay Time](#p0743): khi cạnh có trọng số, chuyển sang Dijkstra.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Graph Theory)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Graph Theory)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Graph Theory)
- [1298. Maximum Candies You Can Get from Boxes](#p1298) (Array, Breadth-First Search, Graph Theory)
- [1311. Get Watched Videos by Your Friends](#p1311) (Array, Breadth-First Search, Graph Theory)

---

## <a id="p3244"></a>3244. Shortest Distance After Road Addition Queries II

**Độ khó:** Khó · **Tag:** Array, Greedy, Graph Theory, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3244-shortest-distance-after-road-addition-queries-ii/)

### Bài toán hỏi gì

Giống bài trước: các thành phố `0..n-1` nối bằng đường `i → i + 1`, lần lượt thêm đường một chiều mới và hỏi đường ngắn nhất từ 0 tới `n - 1` sau mỗi lần. Khác biệt: `n` và số truy vấn lên tới 10^5, và đề **đảm bảo các con đường mới không cắt nhau** (không có hai đường `a → b`, `c → d` với `a < c < b < d`).

### Cách nghĩ

- **Ngây thơ:** BFS lại sau mỗi truy vấn như [3243. Shortest Distance After Road Addition Queries I](#p3243): O(q·n) ≈ 10^10, quá chậm.
- **Câu hỏi then chốt:** điều kiện "không cắt nhau" cho ta gì? Hai đoạn `[a, b]` và `[c, d]` hoặc rời nhau, hoặc lồng nhau. Như dấu ngoặc!
- Hệ quả: đường đi ngắn nhất luôn là một **chuỗi** nhảy từ trái sang phải. Khi thêm đường `u → v`:
  - nếu `u` đã bị một đường dài hơn **nhảy qua** (nằm bên trong một đoạn đã dùng), đường mới nằm lọt trong đoạn đó và không giúp gì;
  - nếu chuỗi hiện tại đã nhảy từ `u` tới một điểm `≥ v`, đường mới cũng vô ích;
  - ngược lại, đường mới thay thế mọi bước trong chuỗi từ `u` tới `v`: các thành phố nằm giữa bị **xóa khỏi chuỗi**.
- Vì không cắt nhau, một thành phố đã bị nhảy qua thì không bao giờ quay lại chuỗi. Mỗi thành phố bị xóa nhiều nhất một lần, nên tổng công sức của mọi truy vấn là O(n + q): **phân tích khấu hao**.
- Đáp án sau mỗi truy vấn chính là số cạnh còn lại trong chuỗi; giảm 1 mỗi khi xóa một thành phố.

### Kiến thức cần có trước

- Danh sách liên kết biểu diễn bằng mảng `nxt[i]`.
- Phân tích khấu hao: mỗi phần tử bị xóa tối đa một lần.
- Bài nền [3243. Shortest Distance After Road Addition Queries I](#p3243).

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, truy vấn `2 → 4`, `0 → 2`, `0 → 4`. Chuỗi ban đầu `0 → 1 → 2 → 3 → 4` có 4 cạnh.

```mermaid
flowchart LR
    S0["Chuỗi 0-1-2-3-4<br/>4 cạnh"] -- "thêm 2 → 4<br/>xóa 3" --> S1["Chuỗi 0-1-2-4<br/>3 cạnh"]
    S1 -- "thêm 0 → 2<br/>xóa 1" --> S2["Chuỗi 0-2-4<br/>2 cạnh"]
    S2 -- "thêm 0 → 4<br/>xóa 2" --> S3["Chuỗi 0-4<br/>1 cạnh"]
```

Xử lý một truy vấn `(u, v)`:

```mermaid
flowchart TD
    Q["Truy vấn u → v"] --> A{"u đã bị xóa<br/>(nxt[u] = 0)?"}
    A -- "Có" --> K(["Không đổi"])
    A -- "Không" --> B{"nxt[u] ≥ v?"}
    B -- "Có" --> K
    B -- "Không" --> C["i = nxt[u]; khi i < v:<br/>xóa i, số cạnh - 1, i = nxt cũ của i"]
    C --> D(["nxt[u] = v"])
```

### Các bước giải

1. Đặt `nxt[i] = i + 1` cho `i = 0..n-2`, `edges = n - 1`. Giá trị 0 trong `nxt` nghĩa là thành phố đã bị nhảy qua (thành phố 0 không bao giờ bị nhảy qua nên không nhầm lẫn).
2. Với mỗi truy vấn `(u, v)`: nếu `nxt[u] == 0` hoặc `nxt[u] ≥ v` thì bỏ qua.
3. Ngược lại đi từ `i = nxt[u]` khi `i < v`: lưu `nxt[i]`, đặt `nxt[i] = 0`, giảm `edges`, sang thành phố kế tiếp.
4. Đặt `nxt[u] = v`, ghi `edges` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + q) khấu hao, mỗi thành phố bị xóa nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho mảng `nxt`.

### Sau bài này bạn nên biết

- Một điều kiện "lạ" trong đề (ở đây: không cắt nhau) gần như luôn là chìa khóa của lời giải nhanh. Hãy hỏi: điều kiện này **cấm** tình huống nào?
- Đoạn không cắt nhau có cấu trúc lồng nhau như dấu ngoặc, cho phép xóa vĩnh viễn.
- Mẫu "mỗi phần tử bị xóa một lần" cho độ phức tạp khấu hao tuyến tính dù có vòng lặp lồng nhau.
- Nếu bỏ điều kiện không cắt nhau, lời giải này sai; khi đó phải quay về các kỹ thuật tổng quát hơn.

### Bài nâng cao gợi ý

- [3243. Shortest Distance After Road Addition Queries I](#p3243): phiên bản nhỏ, BFS mỗi lần.
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì tập đoạn khi thêm phần tử, gộp các đoạn liền kề.
- [2382. Maximum Segment Sum After Removals](18-mang-cong-don-va-cay-fenwick.md#p2382): thao tác gộp/xóa đoạn trên dãy, giải bằng Union-Find theo chiều ngược.

### Bài liên quan (cùng tag)

- [1675. Minimize Deviation in Array](17-sap-xep-heap-chia-de-tri.md#p1675) (Array, Greedy, Ordered Set)
- [2497. Maximum Star Sum of a Graph](11-tham-lam.md#p2497) (Array, Graph Theory, Greedy)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Greedy, Ordered Set)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Graph Theory, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)

---

## <a id="p3249"></a>3249. Count the Number of Good Nodes

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-good-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/3249-count-the-number-of-good-nodes/)

### Bài toán hỏi gì

Cho một cây gốc tại nút 0. Một nút là **tốt** nếu mọi cây con của các con trực tiếp của nó có **cùng số nút** (lá cũng được tính là tốt). Đếm số nút tốt.

### Cách nghĩ

- Điều kiện chỉ cần biết **kích thước cây con** của từng con. Kích thước cây con của một nút phụ thuộc vào kích thước cây con của các con: đây là bài toán **hậu tự** (xử lý con trước cha) điển hình.
- **Ngây thơ:** với mỗi nút, đếm lại kích thước từng cây con bằng DFS riêng: O(n²) trên cây dạng đường thẳng.
- **Tốt hơn:** một lượt DFS duy nhất tính `size[u] = 1 + tổng size các con`. Ngay khi cộng `size[con]` vào cha, so nó với kích thước của **con đầu tiên** mà cha đã gặp; khác nhau thì đánh dấu cha "không tốt". Không cần lưu danh sách kích thước.
- Cây có thể sâu tới 10^5 nút, nên dùng DFS bằng ngăn xếp: lấy một thứ tự duyệt (cha trước con), rồi đi **ngược** thứ tự đó để bảo đảm con được xử lý trước cha.
- Cạnh cho dưới dạng vô hướng, nên phải tự xác định cha của mỗi nút khi duyệt từ gốc 0.

### Kiến thức cần có trước

- Duyệt cây bằng DFS, thứ tự tiền tự và hậu tự.
- Tính kích thước cây con.

### Ý tưởng và sơ đồ

Một cây nhỏ: 0 có hai con 1 và 2; 2 có con 3.

```mermaid
flowchart TD
    N0["Nút 0: con có size 1 và 2<br/>khác nhau → không tốt"] --> N1["Nút 1: lá, size 1<br/>tốt"]
    N0 --> N2["Nút 2: một con size 1<br/>tốt, size 2"]
    N2 --> N3["Nút 3: lá, size 1<br/>tốt"]
```

Kết quả là 3 nút tốt (1, 2, 3).

Luồng xử lý:

```mermaid
flowchart LR
    A["DFS lặp từ 0<br/>ghi thứ tự và cha"] --> B["Duyệt ngược thứ tự:<br/>size[cha] += size[u]"]
    B --> C{"Cha đã có con trước đó<br/>với size khác size[u]?"}
    C -- "Có" --> D["Đánh dấu cha không tốt"]
    C -- "Không" --> E["Ghi size con đầu tiên của cha"]
    D --> F(["Đếm số nút còn tốt"])
    E --> F
```

### Các bước giải

1. Dựng danh sách kề; DFS bằng ngăn xếp từ nút 0 để lấy thứ tự và mảng cha.
2. Khởi tạo `size[u] = 1`, `firstChildSize[u] = 0` (chưa có con), `good[u] = true`.
3. Duyệt ngược thứ tự: với nút `u` có cha `p`, cộng `size[u]` vào `size[p]`; nếu `firstChildSize[p] = 0` thì gán bằng `size[u]`, ngược lại nếu khác `size[u]` thì `good[p] = false`.
4. Trả về số nút có `good` là đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút và mỗi cạnh được xét một số hằng lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"thông tin cây con"**: tính từ dưới lên trong một lượt hậu tự.
- So sánh "mọi phần tử bằng nhau" chỉ cần so với phần tử đầu tiên, không cần lưu cả danh sách.
- Đi ngược thứ tự DFS tiền tự là cách đơn giản để có thứ tự hậu tự mà không cần đệ quy.
- Dùng giá trị 0 làm "chưa có" được vì kích thước cây con luôn ≥ 1.

### Bài nâng cao gợi ý

- [2049. Count Nodes With the Highest Score](#p2049): cũng dựa vào kích thước cây con của từng con.
- [1519. Number of Nodes in the Sub-Tree With the Same Label](#p1519): gộp thông tin cây con theo nhãn.
- [110. Balanced Binary Tree](13-cay-nhi-phan.md#p0110): kiểm tra điều kiện cân bằng giữa các cây con trong một lượt hậu tự.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Depth-First Search, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Depth-First Search, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Depth-First Search, Tree)

---

## <a id="p3283"></a>3283. Maximum Number of Moves to Kill All Pawns

**Độ khó:** Khó · **Tag:** Array, Math, Bit Manipulation, Breadth-First Search, Game Theory, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/) · [Lời giải 4 ngôn ngữ](../../hard/3283-maximum-number-of-moves-to-kill-all-pawns/)

### Bài toán hỏi gì

Trên bàn cờ 50 x 50 có một quân mã và tối đa 15 quân tốt. Alice và Bob lần lượt chơi, Alice đi trước. Mỗi lượt, người chơi chọn một quân tốt còn lại, quân mã đi tới đó theo **số nước ít nhất** (đi ngang qua các tốt khác mà không ăn) và ăn nó. Alice muốn tổng số nước đi của quân mã lớn nhất, Bob muốn nhỏ nhất. Tìm tổng số nước khi cả hai chơi tối ưu.

### Cách nghĩ

- **Tách bài thành hai phần độc lập.** Mỗi lượt luôn tốn đúng **khoảng cách mã** giữa hai ô. Vậy trước hết cần bảng khoảng cách giữa mọi cặp điểm quan trọng (vị trí mã ban đầu và các tốt), sau đó mới là trò chơi.
- **Phần 1, khoảng cách:** BFS từ mỗi điểm trên bàn cờ 50 x 50 (2 500 ô, 8 hướng). Chỉ cần `n + 1` lần BFS.
- **Phần 2, trò chơi:** ngây thơ là thử mọi thứ tự ăn tốt, 15! cách, quá lớn. Câu hỏi then chốt: *để quyết định phần còn lại của ván, ta cần biết những gì?* Chỉ cần (a) **tập tốt còn sống** và (b) **quân mã đang đứng đâu** (ở ô của con tốt vừa bị ăn, hoặc vị trí xuất phát). Thứ tự ăn trước đó không quan trọng. Đây là trạng thái bitmask: 2^15 · 16 trạng thái, đủ nhỏ.
- **Ai đi?** Không cần lưu riêng: số tốt đã bị ăn = `n - popcount(mask)`; chẵn thì tới lượt Alice.
- **Minimax:** Alice lấy `max`, Bob lấy `min` của `khoảng cách tới tốt j + giá trị trạng thái sau khi ăn j`.

### Kiến thức cần có trước

- BFS trên lưới với nước đi của quân mã.
- Quy hoạch động bitmask: [847. Shortest Path Visiting All Nodes](#p0847).
- Trò chơi hai người và minimax: [486. Predict the Winner](10-quy-hoach-dong.md#p0486).

### Ý tưởng và sơ đồ

Bố cục lời giải:

```mermaid
flowchart TD
    P["Các điểm: n tốt + vị trí mã ban đầu"] --> B["BFS từ mỗi điểm<br/>→ bảng dist (n+1) x n"]
    B --> D["dp[mask][i]: số nước còn lại<br/>khi tập tốt mask còn sống, mã ở điểm i"]
    D --> T{"n - popcount(mask) chẵn?"}
    T -- "Có: lượt Alice" --> MX["max theo j trong mask của<br/>dist[i][j] + dp[mask bỏ j][j]"]
    T -- "Không: lượt Bob" --> MN["min theo j trong mask của<br/>dist[i][j] + dp[mask bỏ j][j]"]
    MX --> R(["Đáp án dp[tất cả][mã ban đầu]"])
    MN --> R
```

Ví dụ mã ở `(0, 0)`, tốt ở `(1, 2)` (tốt A) và `(2, 4)` (tốt B). Khoảng cách: mã → A = 1, mã → B = 2, A → B = 1.

```mermaid
flowchart LR
    S["Alice, mã ở (0,0)<br/>còn A, B"] -- "ăn A: 1 nước" --> SA["Bob, mã ở A<br/>còn B: +1 = tổng 2"]
    S -- "ăn B: 2 nước" --> SB["Bob, mã ở B<br/>còn A: +1 = tổng 3"]
    SA --> R["Alice chọn max(2, 3) = 3"]
    SB --> R
```

Alice cố tình ăn con tốt xa hơn trước để kéo dài ván.

### Các bước giải

1. Ghép danh sách điểm: `n` tốt, rồi vị trí mã (chỉ số `n`).
2. BFS từ mỗi điểm để có `dist[s][t]`.
3. Khởi tạo `dp[0][*] = 0`. Duyệt `mask` từ 1 đến `2^n - 1` (bỏ một bit luôn cho mask nhỏ hơn, đã tính xong).
4. Với mỗi điểm `i` không thuộc `mask`: xác định người chơi theo `popcount(mask)`, lấy max hoặc min trên mọi `j` trong `mask` của `dist[i][j] + dp[mask ^ (1 << j)][j]`.
5. Trả về `dp[2^n - 1][n]`.

### Độ phức tạp

- **Thời gian:** O(n · 2 500 · 8) cho BFS cộng O(2^n · n²) cho quy hoạch động: khoảng 7·10^6 phép với `n = 15`.
- **Bộ nhớ:** O(2^n · n) cho bảng `dp`.

### Sau bài này bạn nên biết

- **Tách hình học và tổ hợp**: tính trước khoảng cách giữa các điểm quan trọng, rồi giải bài toán trên đồ thị đầy đủ nhỏ gọn đó (giống bài người du lịch).
- Trạng thái trò chơi chỉ cần những gì ảnh hưởng tới **tương lai**: tập còn lại và vị trí hiện tại; lượt chơi thường suy ra được từ số phần tử đã dùng.
- Minimax trên quy hoạch động: cùng một công thức chuyển, chỉ khác `max` hay `min` theo lượt.
- Bỏ qua trạng thái không thể xảy ra (mã đứng trên tốt còn sống) để đỡ tốn thời gian.

### Bài nâng cao gợi ý

- [877. Stone Game](10-quy-hoach-dong.md#p0877): trò chơi hai người cơ bản, minimax trên đoạn.
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486): minimax với quy hoạch động khoảng.
- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái (tập đã thăm, đỉnh hiện tại).
- [688. Knight Probability in Chessboard](10-quy-hoach-dong.md#p0688): nước đi quân mã kết hợp quy hoạch động.

### Bài liên quan (cùng tag)

- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Bitmask, Game Theory, Math)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Math)
- [810. Chalkboard XOR Game](05-toan-va-bit.md#p0810) (Array, Bit Manipulation, Game Theory, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Bitmask, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Bit Manipulation, Bitmask, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Math)

---

## <a id="p3286"></a>3286. Find a Safe Walk Through a Grid

**Độ khó:** Trung bình · **Tag:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/3286-find-a-safe-walk-through-a-grid/)

### Bài toán hỏi gì

Đi từ ô trên cùng bên trái tới ô dưới cùng bên phải của một lưới 0/1, mỗi bước sang một ô kề cạnh. Mỗi ô có giá trị 1 mà ta đứng lên (kể cả ô xuất phát và ô đích) làm mất 1 máu. Hỏi có cách đi để tới đích mà vẫn còn ít nhất 1 máu không.

### Cách nghĩ

- **Ngây thơ:** DFS thử mọi đường đi rồi kiểm tra máu. Số đường đi tăng theo hàm mũ, và còn phải xử lý đi vòng.
- **Câu hỏi then chốt:** "còn ít nhất 1 máu" nghĩa là số ô 1 trên đường đi phải **nhỏ hơn** `health`. Vậy ta chỉ cần biết **đường đi rẻ nhất** tốn bao nhiêu ô 1. Bài toán là đường đi ngắn nhất trên đồ thị lưới, trọng số là giá trị của ô bước vào.
- Trọng số chỉ là **0 hoặc 1**. Dijkstra với heap làm được (O(mn log mn)), nhưng có cách gọn hơn: **BFS 0-1**. Dùng hàng đợi hai đầu: bước vào ô 0 (cạnh trọng số 0) thì đẩy vào **đầu** hàng đợi, bước vào ô 1 thì đẩy vào **cuối**. Như vậy hàng đợi luôn chỉ chứa hai mức khoảng cách liên tiếp và các ô được lấy ra theo thứ tự khoảng cách tăng dần, đúng như Dijkstra nhưng không cần heap.
- Đừng quên ô xuất phát: nếu nó là 1 thì khoảng cách ban đầu đã là 1.

### Kiến thức cần có trước

- BFS trên lưới, bốn hướng đi.
- Thuật toán Dijkstra và lý do nó đúng (lấy ra theo khoảng cách tăng dần).
- Hàng đợi hai đầu (deque).

### Ý tưởng và sơ đồ

Lưới 3 x 3 chỉ có ô giữa là 0, mọi ô khác là 1:

```mermaid
flowchart LR
    S["(0,0)<br/>dist 1"] --> A["(0,1)<br/>dist 2"]
    A --> C["(1,1) là ô 0<br/>dist 2, vào đầu deque"]
    C --> D["(1,2)<br/>dist 3"]
    D --> E["(2,2)<br/>dist 4"]
    E --> R(["Rẻ nhất 4 ô 1:<br/>health 5 → true<br/>health 4 → false"])
```

Đi men theo viền tốn 5 ô 1, đi qua ô giữa chỉ tốn 4, nên cần `health ≥ 5`.

Quy tắc đẩy vào deque khi xét một ô kề:

```mermaid
flowchart TD
    P["Lấy ô (r, c) ở đầu deque"] --> N["Xét ô kề (nr, nc)"]
    N --> Q{"dist[r][c] + grid[nr][nc]<br/>nhỏ hơn dist[nr][nc]?"}
    Q -- "Không" --> N2["Bỏ qua"]
    Q -- "Có" --> U["Cập nhật dist[nr][nc]"]
    U --> Z{"grid[nr][nc] == 0 ?"}
    Z -- "Có" --> F["Đẩy vào đầu deque"]
    Z -- "Không" --> B["Đẩy vào cuối deque"]
```

### Các bước giải

1. Khởi tạo `dist` toàn vô cùng, `dist[0][0] = grid[0][0]`, đưa ô xuất phát vào deque.
2. Lấy ô ở đầu deque; với mỗi ô kề, tính `nd = dist + grid[ô kề]`. Nếu nhỏ hơn khoảng cách hiện tại thì cập nhật và đẩy vào đầu (ô 0) hoặc cuối (ô 1).
3. Khi deque rỗng, trả về `dist[m-1][n-1] < health`.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô được cập nhật nhiều nhất vài lần, mỗi lần xét 4 hàng xóm.
- **Bộ nhớ:** O(m · n) cho bảng khoảng cách và deque.

### Sau bài này bạn nên biết

- Khi gặp điều kiện "còn đủ tài nguyên", hãy chuyển thành **tối thiểu hóa chi phí** rồi so sánh với ngân sách.
- **BFS 0-1** là công cụ chuẩn cho đồ thị có trọng số 0/1: nhanh như BFS, đúng như Dijkstra.
- Trọng số đặt trên **ô** chứ không phải trên **cạnh**: quy ước "trả tiền khi bước vào ô", và nhớ cộng riêng ô xuất phát.
- Bất đẳng thức chặt: còn ít nhất 1 máu nghĩa là `chi phí < health`, không phải `≤`.

### Bài nâng cao gợi ý

- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): gần như cùng bài, BFS 0-1 trên lưới.
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368): cạnh theo mũi tên tốn 0, đổi hướng tốn 1, BFS 0-1 kinh điển.
- [1631. Path With Minimum Effort](#p1631): trọng số không còn là 0/1, cần Dijkstra hoặc chặt nhị phân.
- [743. Network Delay Time](#p0743): Dijkstra tổng quát trên đồ thị có hướng.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3341. Find Minimum Time to Reach Last Room I](#p3341) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3342. Find Minimum Time to Reach Last Room II](#p3342) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Graph Theory, Matrix)

---

## <a id="p3310"></a>3310. Remove Methods From Project

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-methods-from-project/) · [Lời giải 4 ngôn ngữ](../../medium/3310-remove-methods-from-project/)

### Bài toán hỏi gì

Có `n` phương thức và danh sách lời gọi `a → b`. Phương thức `k` có lỗi; nó cùng mọi phương thức mà nó gọi tới (trực tiếp hay gián tiếp) tạo thành **nhóm đáng ngờ**. Nhóm này chỉ được xóa cùng lúc và chỉ khi không phương thức nào ngoài nhóm gọi vào trong nhóm. Trả về các phương thức còn lại (thứ tự bất kỳ).

### Cách nghĩ

- **Bước 1, nhóm đáng ngờ là gì?** Chính là tập đỉnh **đến được từ `k`** trong đồ thị có hướng. Một lần DFS/BFS là xong.
- **Bước 2, khi nào được xóa?** Khi không có cạnh nào **từ ngoài vào trong** nhóm. Không cần lo cạnh từ trong ra ngoài: nếu phương thức đáng ngờ gọi ai thì người đó cũng đáng ngờ, nên cạnh như vậy không tồn tại.
- Vậy chỉ cần quét danh sách cạnh một lần: gặp cạnh `a → b` với `a` ngoài nhóm và `b` trong nhóm thì không xóa được, trả về tất cả.
- Không cần thuật toán phức tạp: bài này kiểm tra xem bạn có **dịch đúng đề** thành hai câu hỏi đồ thị cơ bản hay không.

### Kiến thức cần có trước

- Biểu diễn đồ thị có hướng bằng danh sách kề.
- DFS hoặc BFS để tìm tập đỉnh đến được (như [841. Keys and Rooms](#p0841)).
- DFS bằng ngăn xếp tường minh để tránh tràn đệ quy khi n tới 10^5.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, `k = 0`, lời gọi `1→2, 0→2, 0→1, 3→4`:

```mermaid
flowchart LR
    M0["0 (lỗi)"] --> M1["1"]
    M0 --> M2["2"]
    M1 --> M2
    M3["3"] --> M4["4"]
```

Nhóm đáng ngờ `{0, 1, 2}`; không cạnh nào từ `{3, 4}` đi vào nhóm, nên xóa được và còn lại `[3, 4]`.

Quy trình quyết định:

```mermaid
flowchart TD
    A["DFS từ k: đánh dấu nhóm đáng ngờ"] --> B["Quét mọi cạnh a → b"]
    B --> Q{"a ngoài nhóm và b trong nhóm ?"}
    Q -- "Có, gặp ít nhất một cạnh" --> ALL(["Không xóa được: trả về 0..n-1"])
    Q -- "Không có cạnh nào như vậy" --> REST(["Trả về các đỉnh không bị đánh dấu"])
```

### Các bước giải

1. Dựng danh sách kề từ các lời gọi.
2. DFS từ `k` bằng ngăn xếp, đánh dấu mọi đỉnh đến được.
3. Quét các lời gọi; nếu có `a` không đánh dấu gọi `b` có đánh dấu thì trả về mọi phương thức.
4. Ngược lại trả về các phương thức không bị đánh dấu.

### Độ phức tạp

- **Thời gian:** O(n + e), một lần DFS và một lần quét `e` cạnh.
- **Bộ nhớ:** O(n + e) cho đồ thị và mảng đánh dấu.

### Sau bài này bạn nên biết

- "Mọi thứ mà X gọi tới, trực tiếp hoặc gián tiếp" = tập đến được trong đồ thị có hướng.
- Kiểm tra một tập có "đóng" hay không: chỉ cần xét các cạnh cắt qua ranh giới của tập.
- Với đồ thị lớn, dùng DFS lặp thay vì đệ quy.
- Trường hợp `k` gọi vòng về chính nó hay chu trình không cần xử lý riêng nhờ mảng đánh dấu.

### Bài nâng cao gợi ý

- [802. Find Eventual Safe States](#p0802): phân loại đỉnh theo khả năng đi vào chu trình.
- [1557. Minimum Number of Vertices to Reach All Nodes](01-mang-va-bang-bam.md#p1557): lập luận bằng cạnh đi vào một đỉnh.
- [841. Keys and Rooms](#p0841): tập đến được từ một đỉnh xuất phát.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p3311"></a>3311. Construct 2D Grid Matching Graph Layout

**Độ khó:** Khó · **Tag:** Array, Hash Table, Graph Theory, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/) · [Lời giải 4 ngôn ngữ](../../hard/3311-construct-2d-grid-matching-graph-layout/)

### Bài toán hỏi gì

Cho một đồ thị vô hướng `n` đỉnh mà thực chất là một **lưới chữ nhật** đã bị xáo nhãn. Hãy xếp các đỉnh vào một mảng hai chiều sao cho hai đỉnh kề nhau trong mảng (trái/phải hoặc trên/dưới) khi và chỉ khi có cạnh nối chúng. Chấp nhận mọi cách xếp đúng.

### Cách nghĩ

- **Ngây thơ:** thử đặt từng đỉnh vào từng ô rồi quay lui. Số cách là n!, vô vọng.
- **Câu hỏi then chốt:** nhìn một đỉnh, ta biết gì về vị trí của nó mà không cần biết nhãn? **Bậc**! Trong lưới có từ hai hàng và hai cột: góc có bậc 2, cạnh viền có bậc 3, bên trong có bậc 4. Nếu lưới chỉ một hàng thì hai đầu có bậc 1.
- **Mỏ neo:** chọn đỉnh có bậc nhỏ nhất. Nếu bậc là 1, đồ thị là một đường thẳng: cứ đi theo nó. Nếu bậc là 2, đó là một **góc**.
- **Dựng hàng đầu:** từ góc, đi dọc một cạnh viền tới góc kế tiếp. Mẹo là luôn bước sang đỉnh chưa thăm có **bậc nhỏ nhất**: như vậy ta không lạc vào bên trong (bậc 4), và với lưới chỉ có 2 hàng (hoặc 2 cột) ta đi theo cạnh ngắn, vẫn là một hàng hợp lệ của lưới xoay. Dừng khi gặp đỉnh có bậc bằng bậc góc.
- **Bóc từng hàng:** khi một hàng đã cố định, mỗi đỉnh của nó chỉ còn **đúng một** hàng xóm chưa thăm: đỉnh ngay bên dưới. Hàng tiếp theo hiện ra ngay.
- Lời giải là duy nhất nếu không tính phép xoay và lật lưới, nên kết quả nào trong tám hình ảnh đối xứng cũng đúng.

### Kiến thức cần có trước

- Danh sách kề và bậc của đỉnh trong đồ thị vô hướng.
- Ý tưởng "bắt đầu từ đỉnh đặc biệt theo bậc" như [1743. Restore the Array From Adjacent Pairs](01-mang-va-bang-bam.md#p1743) (bắt đầu từ đỉnh bậc 1).
- Duyệt đồ thị với mảng đánh dấu đã thăm.

### Ý tưởng và sơ đồ

Bậc của từng ô trong lưới 3 x 4:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A0["2"] --- A1["3"] --- A2["3"] --- A3["2"]
    end
    subgraph H1["Hàng 1"]
        B0["3"] --- B1["4"] --- B2["4"] --- B3["3"]
    end
    subgraph H2["Hàng 2"]
        C0["2"] --- C1["3"] --- C2["3"] --- C3["2"]
    end
```

Góc bậc 2 là điểm xuất phát; đi theo bậc nhỏ nhất giữ ta trên viền cho tới góc tiếp theo.

```mermaid
flowchart TD
    S["Chọn đỉnh bậc nhỏ nhất"] --> Q{"Bậc = 1 ?"}
    Q -- "Có" --> P(["Đường thẳng: đi hết, trả về một hàng"])
    Q -- "Không, là góc" --> R["Hàng đầu: bước sang hàng xóm chưa thăm<br/>có bậc nhỏ nhất, tới khi gặp góc"]
    R --> L["Số hàng = n / độ dài hàng đầu"]
    L --> B["Với mỗi đỉnh của hàng cuối:<br/>hàng xóm chưa thăm duy nhất là đỉnh bên dưới"]
    B --> M{"Đủ số hàng ?"}
    M -- "Chưa" --> B
    M -- "Đủ" --> E(["Trả về lưới"])
```

### Các bước giải

1. Dựng danh sách kề, tính bậc; chọn `start` có bậc nhỏ nhất.
2. Nếu bậc của `start` là 1: đi dọc đường thẳng, trả về một hàng duy nhất.
3. Ngược lại dựng hàng đầu: lặp lại việc bước sang hàng xóm chưa thăm có bậc nhỏ nhất cho tới khi đỉnh cuối có bậc bằng bậc của `start`.
4. Lặp `n / độ dài hàng - 1` lần: với mỗi đỉnh của hàng cuối, lấy hàng xóm chưa thăm của nó làm đỉnh bên dưới.

### Độ phức tạp

- **Thời gian:** O(n + e), mỗi đỉnh được đặt một lần và danh sách kề được quét số lần hằng số.
- **Bộ nhớ:** O(n + e).

### Sau bài này bạn nên biết

- **Bất biến theo cấu trúc** (bậc, số hàng xóm) giúp "khôi phục vị trí" khi nhãn bị xáo.
- Chọn mỏ neo cẩn thận rồi để phần còn lại **bị ép buộc**: mỗi bước chỉ có một lựa chọn.
- Đừng quên trường hợp suy biến: lưới một hàng (bậc 1) và lưới 2 x c (góc kề góc).
- Khi đáp án không duy nhất, kiểm thử phải chấp nhận mọi phép xoay và lật.

### Bài nâng cao gợi ý

- [1743. Restore the Array From Adjacent Pairs](01-mang-va-bang-bam.md#p1743): phiên bản một chiều, bắt đầu từ đầu mút bậc 1.
- [2392. Build a Matrix With Conditions](#p2392): xếp số vào ma trận theo ràng buộc hàng và cột bằng sắp xếp tô pô.
- [310. Minimum Height Trees](#p0310): bóc đồ thị từng lớp theo bậc, cùng tinh thần "bóc từ ngoài vào".

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) (Array, Hash Table, Matrix)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Graph Theory, Matrix)
- [840. Magic Squares In Grid](01-mang-va-bang-bam.md#p0840) (Array, Hash Table, Matrix)
- [924. Minimize Malware Spread](#p0924) (Array, Graph Theory, Hash Table)

---

## <a id="p3319"></a>3319. K-th Largest Perfect Subtree Size in Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Sorting, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/3319-k-th-largest-perfect-subtree-size-in-binary-tree/)

### Bài toán hỏi gì

Trong một cây nhị phân, xét mọi cây con **hoàn hảo** (mọi tầng đều đầy đủ nút). Sắp kích thước của chúng giảm dần (kích thước bằng nhau vẫn tính riêng) và trả về kích thước thứ `k`, hoặc -1 nếu không có đủ `k` cây con như vậy.

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt lại cả cây con của nó để kiểm tra có hoàn hảo không. Mỗi lần kiểm tra tốn O(kích thước), tổng có thể lên O(n²) với cây lệch.
- **Câu hỏi đúng:** cây con gốc `v` hoàn hảo khi nào, nếu ta **đã biết** câu trả lời cho hai con? Khi và chỉ khi cả hai con đều hoàn hảo **và cùng chiều cao**. Cây rỗng được xem là hoàn hảo với chiều cao 0.
- Như vậy thông tin cần truyền từ dưới lên chỉ là một số: "chiều cao hoàn hảo" của cây con, hoặc -1 nếu không hoàn hảo. Đây đúng là khuôn mẫu **DFS hậu thứ tự trả về một giá trị tổng hợp**, giống cách [110. Balanced Binary Tree](13-cay-nhi-phan.md#p0110) kiểm tra cây cân bằng.
- Một cây hoàn hảo cao `h` có đúng `2^h - 1` nút, nên không cần đếm nút riêng.
- Cuối cùng sắp xếp các kích thước giảm dần và lấy phần tử thứ `k`.

### Kiến thức cần có trước

- Duyệt cây hậu thứ tự (con trước, cha sau), như [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) và [110. Balanced Binary Tree](13-cay-nhi-phan.md#p0110).
- Tính chất của cây nhị phân hoàn hảo: chiều cao `h` thì có `2^h - 1` nút.
- Duyệt bằng ngăn xếp để tránh tràn đệ quy với cây sâu.

### Ý tưởng và sơ đồ

Quyết định tại mỗi nút:

```mermaid
flowchart TD
    N["Nút v, đã có hl = h(trái), hr = h(phải)<br/>(con rỗng có h = 0)"] --> Q{"hl ≥ 0 và hl = hr?"}
    Q -- "Có" --> P["h(v) = hl + 1<br/>ghi nhận kích thước 2^(hl+1) - 1"]
    Q -- "Không" --> X["h(v) = -1<br/>(không hoàn hảo)"]
```

Ví dụ cây `[1, 2, 3, 4, 5, 6, 7]` (đầy đủ ba tầng):

```mermaid
flowchart TD
    A["1: h = 3, size 7"] --> B["2: h = 2, size 3"]
    A --> C["3: h = 2, size 3"]
    B --> D["4: h = 1, size 1"]
    B --> E["5: h = 1, size 1"]
    C --> F["6: h = 1, size 1"]
    C --> G["7: h = 1, size 1"]
```

Danh sách kích thước là `[7, 3, 3, 1, 1, 1, 1]`: với `k = 1` đáp án là 7, với `k = 3` là 3. Nếu cây là `[1, 2, 3, null, 4]` thì nút 2 có con trái rỗng (h = 0) và con phải là lá (h = 1), lệch nhau nên nút 2 và nút 1 đều không hoàn hảo; chỉ còn hai lá 3 và 4.

### Các bước giải

1. Duyệt cây theo hậu thứ tự bằng ngăn xếp (mỗi nút được đẩy hai lần: lần đầu để mở con, lần sau để xử lý).
2. Với mỗi nút, lấy chiều cao hoàn hảo của hai con (rỗng là 0).
3. Nếu hai con hoàn hảo và cùng cao `h`, gán chiều cao `h + 1` và thêm `2^(h+1) - 1` vào danh sách; ngược lại gán -1.
4. Sắp xếp danh sách giảm dần, trả về phần tử thứ `k` hoặc -1.

### Độ phức tạp

- **Thời gian:** O(n log n), duyệt O(n) cộng với sắp xếp các kích thước.
- **Bộ nhớ:** O(n) cho bảng chiều cao, ngăn xếp và danh sách kích thước.

### Sau bài này bạn nên biết

- Mẫu **"trả về giá trị đặc biệt -1 để báo hỏng"**: một số nguyên vừa mang chiều cao vừa mang cờ hợp lệ, giúp cha quyết định trong O(1).
- Cây rỗng có chiều cao 0 là quy ước giúp lá tự nhiên trở thành cây hoàn hảo cao 1, không cần trường hợp riêng.
- Vì kích thước chỉ có dạng `2^h - 1` (chỉ O(log n) giá trị khác nhau), có thể thay sắp xếp bằng đếm theo `h`, nhưng sắp xếp đã đủ nhanh.

### Bài nâng cao gợi ý

- [110. Balanced Binary Tree](13-cay-nhi-phan.md#p0110): cùng khuôn mẫu trả về chiều cao hoặc -1, điều kiện là chênh lệch không quá 1.
- [222. Count Complete Tree Nodes](13-cay-nhi-phan.md#p0222): khai thác tính chất cây hoàn hảo để đếm nút nhanh hơn O(n).
- [1373. Maximum Sum BST in Binary Tree](13-cay-nhi-phan.md#p1373): DFS hậu thứ tự trả về nhiều thông tin hơn (min, max, tổng, hợp lệ).

### Bài liên quan (cùng tag)

- [987. Vertical Order Traversal of a Binary Tree](13-cay-nhi-phan.md#p0987) (Binary Tree, Depth-First Search, Sorting, Tree)
- [1305. All Elements in Two Binary Search Trees](13-cay-nhi-phan.md#p1305) (Binary Tree, Depth-First Search, Sorting, Tree)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p3331"></a>3331. Find Subtree Sizes After Changes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-subtree-sizes-after-changes/) · [Lời giải 4 ngôn ngữ](../../medium/3331-find-subtree-sizes-after-changes/)

### Bài toán hỏi gì

Cho một cây gốc 0, mỗi nút mang một chữ cái. Cùng một lúc, mọi nút (trừ gốc) được gắn lại vào **tổ tiên gần nhất có cùng chữ cái** với nó, nếu có. Hãy trả về kích thước cây con của mọi nút trong cây mới.

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, leo dần lên cha để tìm tổ tiên cùng chữ. Cây dạng đường thẳng làm việc leo này tốn O(n) mỗi nút, tổng O(n²).
- **Câu hỏi đúng:** khi đang đứng ở một nút trong DFS, những tổ tiên của nó là gì? Chính là các nút trên **đường đi từ gốc tới nó**, tức các nút đang "mở" trong DFS.
- Vậy giữ cho mỗi chữ cái một **ngăn xếp** các nút đang mở mang chữ đó. Đỉnh ngăn xếp của chữ `c` là tổ tiên gần nhất có chữ `c`. Vào nút thì đẩy, rời nút thì lấy ra. Mỗi truy vấn chỉ tốn O(1).
- Mọi thay đổi diễn ra "cùng lúc" trên cây **gốc**, nên chỉ cần đọc từ cây gốc trong một lượt DFS, không lo thay đổi trước ảnh hưởng thay đổi sau.
- **Tính kích thước:** cha mới luôn là một tổ tiên trong cây cũ, nên trong thứ tự tiền tự của cây cũ, cha mới đứng trước con. Duyệt ngược thứ tự tiền tự và cộng kích thước con vào cha mới là đủ, không cần dựng cây mới.

### Kiến thức cần có trước

- DFS trên cây cho bởi mảng `parent`, duyệt bằng ngăn xếp.
- Ý tưởng "đường đi hiện tại" trong DFS (backtracking: vào thì thêm, ra thì bỏ).
- Tính kích thước cây con bằng thứ tự topo ngược.

### Ý tưởng và sơ đồ

Ví dụ `parent = [-1, 0, 0, 1, 1, 1]`, `s = "abaabc"`. Cây cũ:

```mermaid
flowchart TD
    N0["0: a"] --> N1["1: b"]
    N0 --> N2["2: a"]
    N1 --> N3["3: a"]
    N1 --> N4["4: b"]
    N1 --> N5["5: c"]
```

Khi DFS tới nút 3 (chữ `a`), ngăn xếp của `a` đang là `[0]`, nên cha mới của 3 là 0. Nút 4 (chữ `b`) thấy ngăn xếp `b` là `[1]`, giữ cha 1. Cây mới:

```mermaid
flowchart TD
    M0["0: a, size 6"] --> M1["1: b, size 3"]
    M0 --> M2["2: a, size 1"]
    M0 --> M3["3: a, size 1"]
    M1 --> M4["4: b, size 1"]
    M1 --> M5["5: c, size 1"]
```

Kết quả `[6, 3, 1, 1, 1, 1]`.

### Các bước giải

1. Lập danh sách con từ mảng `parent`.
2. DFS bằng ngăn xếp `(nút, chỉ số con kế tiếp)`. Khi vào nút: ghi vào thứ tự tiền tự; nếu ngăn xếp chữ của nó khác rỗng thì cha mới là đỉnh ngăn xếp; đẩy nút vào ngăn xếp chữ đó. Khi rời nút: lấy nó ra.
3. Khởi tạo mọi kích thước bằng 1; duyệt ngược thứ tự tiền tự, cộng kích thước mỗi nút (trừ gốc) vào cha mới.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút vào và ra ngăn xếp một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"ngăn xếp theo khóa trên đường DFS"** trả lời "tổ tiên gần nhất có thuộc tính X" trong O(1).
- Thay đổi "đồng thời" nghĩa là mọi quyết định dựa trên trạng thái cũ; đọc hết rồi mới áp dụng.
- Khi cha mới luôn là tổ tiên cũ, thứ tự tiền tự cũ vẫn là một thứ tự topo hợp lệ của cây mới.

### Bài nâng cao gợi ý

- [1519. Number of Nodes in the Sub-Tree With the Same Label](#p1519): đếm theo chữ cái trong cây con, cũng dựa vào DFS và mảng đếm 26 chữ.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): DFS trên cây cho bởi mảng `parent` với ràng buộc về chữ cái.
- [3327. Check if DFS Strings Are Palindromes](04-xu-ly-chuoi.md#p3327): cùng kiểu dữ liệu đầu vào, làm phẳng cây thành chuỗi.

### Bài liên quan (cùng tag)

- [3327. Check if DFS Strings Are Palindromes](04-xu-ly-chuoi.md#p3327) (Array, Depth-First Search, Hash Table, String, Tree)
- [690. Employee Importance](#p0690) (Array, Depth-First Search, Hash Table, Tree)
- [721. Accounts Merge](#p0721) (Array, Depth-First Search, Hash Table, String)
- [839. Similar String Groups](#p0839) (Array, Depth-First Search, Hash Table, String)
- [1110. Delete Nodes And Return Forest](13-cay-nhi-phan.md#p1110) (Array, Depth-First Search, Hash Table, Tree)
- [1202. Smallest String With Swaps](#p1202) (Array, Depth-First Search, Hash Table, String)

---

## <a id="p3341"></a>3341. Find Minimum Time to Reach Last Room I

**Độ khó:** Trung bình · **Tag:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/) · [Lời giải 4 ngôn ngữ](../../medium/3341-find-minimum-time-to-reach-last-room-i/)

### Bài toán hỏi gì

Các phòng xếp thành lưới `n x m`. Ta đứng ở phòng góc trên trái lúc thời điểm 0. Mỗi bước sang phòng kề cạnh mất 1 giây, và chỉ được bắt đầu bước vào phòng `(i, j)` khi thời gian đã đạt `moveTime[i][j]`. Tìm thời điểm sớm nhất có mặt ở phòng góc dưới phải.

### Cách nghĩ

- **BFS thường không đủ:** BFS tìm đường ít bước nhất, nhưng ở đây đường ít bước có thể phải chờ rất lâu trước một phòng "đóng cửa muộn", trong khi đường vòng lại tới sớm hơn. Thời gian, không phải số bước, mới là thứ cần tối thiểu.
- **Mô hình hóa:** mỗi phòng là một đỉnh, mỗi cặp phòng kề là một cạnh. Nếu đang ở phòng hiện tại lúc `now`, thì tới được phòng kề lúc `max(now, moveTime[kề]) + 1`: chờ tới khi phòng mở, rồi bước.
- **Câu hỏi then chốt:** Dijkstra có còn đúng khi chi phí cạnh phụ thuộc thời điểm tới? Có, nếu hàm "thời điểm tới" **không giảm** theo `now`. Ở đây `max(now, T) + 1` không giảm: tới sớm hơn không bao giờ thiệt (cùng lắm thì đứng chờ). Vì vậy tham lam "luôn mở rộng phòng có thời điểm tới nhỏ nhất" vẫn đúng như Dijkstra thường.
- Lưới tối đa 50 x 50, Dijkstra với hàng đợi ưu tiên là quá đủ.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên (min-heap), ví dụ [743. Network Delay Time](#p0743).
- Duyệt bốn hướng trên lưới, kiểm tra biên.
- Kỹ thuật bỏ qua phần tử "cũ" trong heap (lazy deletion).

### Ý tưởng và sơ đồ

Ví dụ `moveTime = [[0, 4], [4, 4]]`: cả hai phòng kề đều mở lúc 4, nên dù đi đường nào cũng phải chờ.

```mermaid
flowchart LR
    A["(0,0)<br/>t = 0"] -- "chờ tới 4, bước 1 giây" --> B["(1,0)<br/>t = 5"]
    A -- "chờ tới 4, bước 1 giây" --> C["(0,1)<br/>t = 5"]
    B -- "phòng đã mở, bước 1 giây" --> D["(1,1)<br/>t = 6"]
    C --> D
    D --> R(["Đáp án 6"])
```

Một bước của Dijkstra:

```mermaid
flowchart TD
    P["Lấy (d, ô) nhỏ nhất khỏi heap"] --> Q{"d lớn hơn dist[ô]?"}
    Q -- "Có, bản cũ" --> P
    Q -- "Không" --> T{"Là ô đích?"}
    T -- "Có" --> R(["Trả về d"])
    T -- "Không" --> N["Với mỗi ô kề:<br/>nd = max(d, moveTime) + 1"]
    N --> U{"nd < dist[kề]?"}
    U -- "Có" --> PU["Cập nhật dist, đẩy vào heap"] --> P
    U -- "Không" --> P
```

### Các bước giải

1. Khởi tạo `dist` bằng vô cực, `dist[0][0] = 0`, đẩy `(0, 0, 0)` vào min-heap.
2. Lấy phần tử nhỏ nhất `(d, i, j)`; bỏ qua nếu `d > dist[i][j]`; trả về `d` nếu là ô đích.
3. Với mỗi ô kề hợp lệ, tính `nd = max(d, moveTime[ni][nj]) + 1`; nếu nhỏ hơn `dist[ni][nj]` thì cập nhật và đẩy vào heap.

### Độ phức tạp

- **Thời gian:** O(n·m·log(n·m)), mỗi ô được đẩy vào heap một số lần hằng số (tối đa bốn).
- **Bộ nhớ:** O(n·m) cho `dist` và heap.

### Sau bài này bạn nên biết

- Dijkstra vẫn áp dụng được khi chi phí cạnh phụ thuộc vào thời điểm tới, miễn là "tới sớm không bao giờ làm tới đích muộn hơn" (tính chất FIFO).
- Chờ tại chỗ được mô hình bằng `max(now, mở cửa)`, không cần thêm đỉnh hay cạnh.
- Trả về ngay khi lấy ô đích ra khỏi heap: lúc đó thời gian đã tối ưu.

### Bài nâng cao gợi ý

- [3342. Find Minimum Time to Reach Last Room II](#p3342): thời gian mỗi bước xen kẽ 1 và 2 giây, cần một nhận xét về tính chẵn lẻ.
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577): cũng có thời điểm mở ô, nhưng không được đứng yên, phải đi tới đi lui.
- [778. Swim in Rising Water](#p0778): "chờ nước dâng" trên lưới, giải bằng Dijkstra hoặc tìm kiếm nhị phân.
- [1631. Path With Minimum Effort](#p1631): Dijkstra trên lưới với chi phí đường đi là cực đại thay vì tổng.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3342. Find Minimum Time to Reach Last Room II](#p3342) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3342"></a>3342. Find Minimum Time to Reach Last Room II

**Độ khó:** Trung bình · **Tag:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3342-find-minimum-time-to-reach-last-room-ii/)

### Bài toán hỏi gì

Cùng lưới phòng và thời điểm mở cửa `moveTime` như phần I, nhưng độ dài các bước đi xen kẽ: bước thứ nhất mất 1 giây, bước thứ hai 2 giây, bước thứ ba lại 1 giây, cứ thế. Tìm thời điểm sớm nhất tới phòng góc dưới phải. Lưới lớn tới 750 x 750.

### Cách nghĩ

- **Vướng mắc đầu tiên:** chi phí bước tiếp theo phụ thuộc vào **số bước đã đi**, tức phụ thuộc cả đường đi. Cách máy móc là nhân đôi trạng thái thành `(ô, số bước chẵn hay lẻ)` rồi chạy Dijkstra trên 2·n·m đỉnh. Cách đó đúng, nhưng có cách gọn hơn.
- **Quan sát then chốt:** mỗi bước trên lưới làm `i + j` thay đổi đúng 1. Xuất phát ở `(0, 0)` với `i + j = 0`, nên khi đứng ở `(i, j)`, số bước đã đi **luôn cùng tính chẵn lẻ với `i + j`**, bất kể đi đường nào.
- Hệ quả: bước rời khỏi ô `(i, j)` là bước thứ `(số bước đã đi) + 1`, nên tốn 1 giây nếu `i + j` chẵn và 2 giây nếu `i + j` lẻ. Chi phí là `(i + j) % 2 + 1`, **chỉ phụ thuộc vào ô**, không phụ thuộc đường đi.
- Vậy bài toán quay về đúng Dijkstra của phần I, chỉ đổi chi phí cạnh. Lập luận "tới sớm không thiệt" vẫn giữ nguyên.

### Kiến thức cần có trước

- Phần I: [3341. Find Minimum Time to Reach Last Room I](#p3341).
- Dijkstra với min-heap.
- Tô màu bàn cờ: trên lưới, mỗi bước đổi màu ô (chẵn lẻ của `i + j`).

### Ý tưởng và sơ đồ

Tô lưới như bàn cờ: ô trắng có `i + j` chẵn, ô đen có `i + j` lẻ. Mọi bước đều đi từ trắng sang đen hoặc ngược lại.

```mermaid
flowchart LR
    W1["Ô trắng (i+j chẵn)<br/>đã đi số bước chẵn"] -- "bước lẻ: 1 giây" --> B1["Ô đen (i+j lẻ)<br/>đã đi số bước lẻ"]
    B1 -- "bước chẵn: 2 giây" --> W2["Ô trắng"]
    W2 -- "1 giây" --> B2["Ô đen"]
```

Ví dụ `moveTime = [[0, 4], [4, 4]]`:

```mermaid
flowchart TD
    A["(0,0), t = 0<br/>i+j chẵn: bước tốn 1"] --> B["(1,0): max(0, 4) + 1 = 5<br/>i+j lẻ: bước tốn 2"]
    B --> C["(1,1): max(5, 4) + 2 = 7"]
    C --> R(["Đáp án 7"])
```

### Các bước giải

1. Chạy Dijkstra từ `(0, 0)` với thời điểm 0, giống phần I.
2. Khi mở rộng ô `(i, j)` ở thời điểm `d`, chi phí bước là `cost = (i + j) % 2 + 1`.
3. Ô kề nhận thời điểm `max(d, moveTime[ni][nj]) + cost`; cập nhật nếu tốt hơn.
4. Trả về thời điểm khi lấy ô đích ra khỏi heap.

### Độ phức tạp

- **Thời gian:** O(n·m·log(n·m)), với lưới 750 x 750 là khoảng 5,6·10^5 ô.
- **Bộ nhớ:** O(n·m).
- Thời gian có thể vượt 10^9 một chút, nên trong C# dùng `long` cho an toàn.

### Sau bài này bạn nên biết

- Khi chi phí có vẻ phụ thuộc "lịch sử", hãy tìm một **bất biến** cho phép suy lịch sử từ trạng thái hiện tại. Trên lưới, chẵn lẻ của `i + j` là bất biến kinh điển.
- Nếu không tìm ra bất biến, cách an toàn là **mở rộng trạng thái** (ô, thông tin phụ) rồi chạy Dijkstra trên đồ thị lớn hơn.
- Giữ nguyên khung Dijkstra, chỉ thay hàm chi phí: tái sử dụng lời giải phần I là cách làm nhanh nhất.

### Bài nâng cao gợi ý

- [2577. Minimum Time to Visit a Cell In a Grid](#p2577): cũng dùng chẵn lẻ của thời gian để tính thời gian chờ khi phải đi tới đi lui.
- [1824. Minimum Sideway Jumps](10-quy-hoach-dong.md#p1824): đường đi ngắn nhất với trạng thái mở rộng (vị trí, làn đường).
- [743. Network Delay Time](#p0743): Dijkstra cơ bản để ôn lại khung thuật toán.

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3286. Find a Safe Walk Through a Grid](#p3286) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [3341. Find Minimum Time to Reach Last Room I](#p3341) (Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3367"></a>3367. Maximize Sum of Weights after Edge Removals

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/) · [Lời giải 4 ngôn ngữ](../../hard/3367-maximize-sum-of-weights-after-edge-removals/)

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh và một số `k`. Ta được xóa cạnh sao cho mỗi đỉnh còn lại **không quá `k` cạnh** nối với nó. Hãy giữ lại các cạnh sao cho tổng trọng số còn lại lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con cạnh, 2^(n-1) khả năng. Không thể với n tới 10^5.
- **Tham lam theo cạnh nặng?** Giữ cạnh nặng nhất trước có vẻ hợp lý, nhưng một cạnh nặng có thể "chiếm chỗ" của hai đỉnh và làm mất nhiều cạnh vừa phải khác. Cần một cách nhìn có cấu trúc hơn.
- **Câu hỏi then chốt:** nếu treo cây ở đỉnh 0, mỗi cạnh là đúng một cặp cha-con. Với một đỉnh `u`, điều duy nhất mà phần trên của cây "truyền xuống" là: **cạnh nối `u` với cha có được giữ không?** Nếu có, `u` chỉ còn `k - 1` chỗ cho các cạnh xuống con; nếu không, còn `k` chỗ.
- Vậy mỗi đỉnh có **hai trạng thái**: `keep0[u]` (cạnh lên cha bị bỏ, còn `k` chỗ) và `keep1[u]` (cạnh lên cha được giữ, còn `k - 1` chỗ). Đây là mẫu quy hoạch động trên cây kiểu "chọn / không chọn" quen thuộc.
- Tại `u`, với mỗi con `v` qua cạnh trọng số `w`: bỏ cạnh thì được `keep0[v]`, giữ cạnh thì được `w + keep1[v]`. Hãy **mặc định bỏ hết**, rồi tính **lợi ích** khi đổi sang giữ: `gain = w + keep1[v] - keep0[v]`.
- Bây giờ bài toán con tại `u` chỉ còn là: chọn tối đa `k` (hoặc `k - 1`) lợi ích **dương** lớn nhất. Đó là sắp xếp giảm dần rồi lấy đầu danh sách: tham lam đúng ở đây vì các con độc lập với nhau, chỉ cạnh tranh nhau về số chỗ.

### Kiến thức cần có trước

- Duyệt cây theo DFS, xử lý con trước cha (thứ tự hậu tố). Với cây sâu 10^5, nên dùng ngăn xếp thay cho đệ quy.
- Quy hoạch động trên cây với trạng thái "chọn / không chọn", như [337. House Robber III](13-cay-nhi-phan.md#p0337).
- Sắp xếp và lấy k phần tử lớn nhất.

### Ý tưởng và sơ đồ

Ví dụ: cạnh `0-1 (4)`, `0-2 (2)`, `2-3 (12)`, `2-4 (6)`, `k = 2`. Tính từ lá lên gốc:

```mermaid
flowchart TD
    L["Lá 1, 3, 4:<br/>keep0 = keep1 = 0"] --> N2["Đỉnh 2: lợi ích từ con 3 là 12, từ con 4 là 6<br/>keep0[2] = 12 + 6 = 18 (k = 2 chỗ)<br/>keep1[2] = 12 (chỉ 1 chỗ)"]
    N2 --> N0["Đỉnh 0: base = keep0[1] + keep0[2] = 18<br/>lợi ích con 1: 4 + 0 - 0 = 4<br/>lợi ích con 2: 2 + 12 - 18 = -4 (bỏ)"]
    N0 --> R(["keep0[0] = 18 + 4 = 22"])
```

Cạnh `0-2` dù có trọng số 2 vẫn bị bỏ: giữ nó buộc đỉnh 2 bỏ cạnh 6, mất nhiều hơn được. Đó chính là ý nghĩa của lợi ích âm.

Quyết định tại mỗi đỉnh:

```mermaid
flowchart LR
    U["Đỉnh u, các con v"] --> B["base = tổng keep0[v]"]
    U --> G["gain(v) = w + keep1[v] - keep0[v]<br/>chỉ giữ gain dương"]
    G --> S["Sắp xếp giảm dần"]
    S --> K0["keep0[u] = base + tổng k gain đầu"]
    S --> K1["keep1[u] = base + tổng k-1 gain đầu"]
```

### Các bước giải

1. Dựng danh sách kề; dùng ngăn xếp duyệt từ đỉnh 0 để có thứ tự DFS và mảng cha.
2. Đi ngược thứ tự đó (con luôn xong trước cha).
3. Tại `u`: cộng `keep0[v]` của các con vào `base`, gom các lợi ích dương `w + keep1[v] - keep0[v]`.
4. Sắp xếp giảm dần; `keep0[u] = base + k lợi ích đầu`, `keep1[u] = base + k - 1 lợi ích đầu`.
5. Trả về `keep0[0]` vì gốc không có cạnh lên cha.

### Độ phức tạp

- **Thời gian:** O(n log n), tổng kích thước các danh sách lợi ích là n - 1 và mỗi danh sách được sắp xếp một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và hai mảng DP.

### Sau bài này bạn nên biết

- Mẫu **"mặc định một lựa chọn, tính lợi ích khi đổi"**: biến bài chọn tập con thành bài chọn top-k theo lợi ích.
- Trạng thái DP trên cây thường là **thông tin tối thiểu mà cha truyền xuống con**, ở đây chỉ một bit: cạnh lên cha có được giữ không.
- Chỉ lấy lợi ích **dương**: số chỗ là giới hạn trên, không bắt buộc phải dùng hết.
- Tổng trọng số có thể vượt 2^31, dùng số nguyên 64 bit trong C#.
- Cây có thể là một đường dài: tránh đệ quy sâu.

### Bài nâng cao gợi ý

- [337. House Robber III](13-cay-nhi-phan.md#p0337): DP cây hai trạng thái chọn / không chọn, nền tảng của bài này.
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968): DP cây với nhiều trạng thái hơn truyền giữa cha và con.
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246): tại mỗi đỉnh chọn hai giá trị tốt nhất từ các con.

### Bài liên quan (cùng tag)

- [2973. Find Number of Coins to Place in Tree Nodes](#p2973) (Depth-First Search, Dynamic Programming, Sorting, Tree)
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](13-cay-nhi-phan.md#p0337) (Depth-First Search, Dynamic Programming, Tree)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Depth-First Search, Dynamic Programming, Sorting)
- [834. Sum of Distances in Tree](#p0834) (Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968) (Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3372"></a>3372. Maximize the Number of Target Nodes After Connecting Trees I

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/) · [Lời giải 4 ngôn ngữ](../../medium/3372-maximize-the-number-of-target-nodes-after-connecting-trees-i/)

### Bài toán hỏi gì

Có hai cây riêng biệt. Với mỗi đỉnh `i` của cây thứ nhất, ta được nối thêm **một cạnh** giữa một đỉnh cây 1 và một đỉnh cây 2, rồi đếm số đỉnh cách `i` không quá `k` cạnh. Hãy trả về số đếm lớn nhất cho từng `i` (mỗi truy vấn độc lập, cạnh thêm bị gỡ sau đó).

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, thử mọi cặp đỉnh để nối rồi BFS trên đồ thị ghép: O(n · n · m · (n + m)), quá chậm.
- **Câu hỏi then chốt 1:** cạnh thêm có làm thay đổi khoảng cách **trong cây 1** không? Không. Một đường đi giữa hai đỉnh cây 1 không có lý do gì đi sang cây 2 rồi quay về (chỉ có một cạnh nối). Vậy phần đếm trong cây 1 là cố định: số đỉnh cách `i` không quá `k`.
- **Câu hỏi then chốt 2:** nối ở đâu trong cây 1? Mọi đường từ `i` sang cây 2 phải đi qua cạnh mới, nên đầu cạnh phía cây 1 càng gần `i` càng tốt: **nối ngay tại `i`**.
- Khi đó từ `i` sang đỉnh `j` của cây 2 tốn 1 bước, còn lại `k - 1` bước. Phần đếm cây 2 là số đỉnh cách `j` không quá `k - 1`, và ta chọn `j` tốt nhất. Lựa chọn này **không phụ thuộc `i`**, tính một lần.
- Bài toán tách thành hai bài đếm độc lập. Kích thước mỗi cây tới 1000 nên BFS từ mọi đỉnh (O(n²)) là đủ nhanh.
- Lưu ý `k = 0`: không thể bước sang cây 2, phần thứ hai bằng 0.

### Kiến thức cần có trước

- BFS trên cây/đồ thị và giới hạn độ sâu.
- Tính chất đường đi duy nhất trong cây.
- Kỹ thuật tách bài toán thành các phần độc lập rồi cộng lại.

### Ý tưởng và sơ đồ

Phân rã đáp án của một đỉnh `i`:

```mermaid
flowchart LR
    I["Đỉnh i của cây 1"] --> A["Phần 1: số đỉnh cây 1<br/>cách i không quá k"]
    I --> E["Nối cạnh mới tại i<br/>(tốn 1 bước)"]
    E --> B["Phần 2: max theo j của số đỉnh cây 2<br/>cách j không quá k - 1"]
    A --> S(["Đáp án = Phần 1 + Phần 2"])
    B --> S
```

Ví dụ: cây 1 là hình sao tâm 0 với 4 lá, cây 2 là đường `0-1-2-3`, `k = 1`.

```mermaid
flowchart TD
    T1["Cây 1, bán kính 1:<br/>đỉnh 0 thấy 5 đỉnh, mỗi lá thấy 2"] --> R["Cộng 1 vào mọi đỉnh"]
    T2["Cây 2, bán kính 0:<br/>mỗi đỉnh chỉ thấy chính nó, max = 1"] --> R
    R --> OUT(["[6, 3, 3, 3, 3]"])
```

### Các bước giải

1. Viết hàm `within(edges, limit)`: dựng danh sách kề, BFS từ mỗi đỉnh nhưng không mở rộng đỉnh đã ở độ sâu `limit`, trả về số đỉnh thăm được. Nếu `limit < 0` thì trả toàn 0.
2. `first = within(edges1, k)`.
3. `best2 = max(within(edges2, k - 1))`.
4. Đáp án cho đỉnh `i` là `first[i] + best2`.

### Độ phức tạp

- **Thời gian:** O(n² + m²), một BFS cho mỗi đỉnh của mỗi cây.
- **Bộ nhớ:** O(n + m) cho danh sách kề, hàng đợi và mảng khoảng cách.

### Sau bài này bạn nên biết

- Khi đáp án là tổng của hai phần **không tương tác**, tối ưu từng phần riêng. Phần không phụ thuộc truy vấn chỉ tính một lần.
- Lập luận "nối càng gần càng tốt" là một bước tham lam đơn giản nhưng loại bỏ cả một chiều tìm kiếm.
- Chú ý biên `k = 0` (không sang được cây 2) và giới hạn độ sâu trong BFS.
- Bài II cùng bối cảnh nhưng điều kiện "khoảng cách chẵn" cho lời giải O(n + m) hoàn toàn khác.

### Bài nâng cao gợi ý

- [3373. Maximize the Number of Target Nodes After Connecting Trees II](#p3373): thay "không quá k" bằng "chẵn", giải bằng tô hai màu.
- [863. All Nodes Distance K in Binary Tree](13-cay-nhi-phan.md#p0863): đếm/tìm đỉnh theo khoảng cách trong cây.
- [3203. Find Minimum Diameter After Merging Two Trees](#p3203): cũng nối hai cây bằng một cạnh, tối ưu đường kính.

### Bài liên quan (cùng tag)

- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p3373"></a>3373. Maximize the Number of Target Nodes After Connecting Trees II

**Độ khó:** Khó · **Tag:** Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3373-maximize-the-number-of-target-nodes-after-connecting-trees-ii/)

### Bài toán hỏi gì

Bối cảnh giống phần I: hai cây, nối thêm một cạnh giữa chúng cho mỗi truy vấn. Nhưng giờ một đỉnh là "mục tiêu" của `i` khi đường đi giữa chúng có **số cạnh chẵn**. Với mỗi đỉnh `i` của cây 1, tìm số mục tiêu lớn nhất.

### Cách nghĩ

- **Ngây thơ:** BFS từ mọi đỉnh như phần I, O(n²). Nhưng giờ n, m tới 10^5 nên không được.
- **Câu hỏi then chốt:** tính chẵn lẻ của khoảng cách trong cây phụ thuộc vào gì? Đường đi từ `a` tới `b` đi lên tới tổ tiên chung rồi đi xuống, độ dài `depth[a] + depth[b] - 2·depth[lca]`. Số hạng cuối luôn chẵn, nên **tính chẵn lẻ của khoảng cách = tính chẵn lẻ của `depth[a] + depth[b]`**.
- Vậy tô màu mỗi đỉnh theo độ sâu chẵn/lẻ (tô hai màu, cây luôn là đồ thị hai phía). Hai đỉnh cách nhau số chẵn cạnh **khi và chỉ khi cùng màu**.
- Trong cây 1, đỉnh `i` có đúng `size[màu của i]` mục tiêu, không cần BFS.
- Sang cây 2: đi qua cạnh mới tốn 1 bước, **đảo** tính chẵn lẻ. Nối `i` với `j`, mục tiêu trong cây 2 là các đỉnh **khác màu** với `j`. Vì `j` tùy chọn, ta lấy lớp màu lớn hơn của cây 2. Giống phần I, lựa chọn này không phụ thuộc `i`.

### Kiến thức cần có trước

- Tô hai màu (đồ thị hai phía) bằng DFS/BFS.
- Độ sâu trong cây và công thức khoảng cách qua tổ tiên chung.
- Bài [3372. Maximize the Number of Target Nodes After Connecting Trees I](#p3372) để thấy cách tách đáp án thành hai phần.

### Ý tưởng và sơ đồ

Mỗi lần đi qua một cạnh, màu đổi; số bước chẵn đưa ta về cùng màu:

```mermaid
flowchart LR
    A["Màu 0"] -- "1 cạnh" --> B["Màu 1"]
    B -- "1 cạnh" --> C["Màu 0"]
    C -- "1 cạnh" --> D["Màu 1"]
    A -.-|"2 cạnh: cùng màu, khoảng cách chẵn"| C
```

Ví dụ: cây 1 là hình sao tâm 0 với 4 lá; cây 2 là đường `0-1-2-3`.

```mermaid
flowchart TD
    T1["Cây 1: tâm 0 màu 0, 4 lá màu 1<br/>lớp màu: [1, 4]"] --> R["Đỉnh 0: 1 + 2 = 3<br/>Mỗi lá: 4 + 2 = 6"]
    T2["Cây 2: màu 0, 1, 0, 1<br/>lớp lớn nhất: 2"] --> R
    R --> OUT(["[3, 6, 6, 6, 6]"])
```

### Các bước giải

1. Tô hai màu cây 1 bằng DFS dùng ngăn xếp từ đỉnh 0; đếm số đỉnh mỗi màu.
2. Tô hai màu cây 2; `best2 = max(số đỉnh màu 0, số đỉnh màu 1)`.
3. Với mỗi đỉnh `i` của cây 1: đáp án `size1[color1[i]] + best2`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi cây duyệt một lần.
- **Bộ nhớ:** O(n + m).

### Sau bài này bạn nên biết

- Trong cây, **tính chẵn lẻ khoảng cách** chỉ phụ thuộc vào tính chẵn lẻ độ sâu: một bất biến biến O(n²) thành O(n).
- Khi điều kiện là "chẵn/lẻ", hãy nghĩ ngay tới **tô hai màu**.
- Cạnh nối thêm làm **đảo màu**, nên phía cây 2 ta cần lớp khác màu với điểm nối, và vì điểm nối tùy chọn nên chọn lớp lớn hơn.
- So sánh với phần I: cùng bề ngoài nhưng thay đổi điều kiện làm thay đổi hẳn kỹ thuật.

### Bài nâng cao gợi ý

- [785. Is Graph Bipartite?](#p0785): kiểm tra tô hai màu trên đồ thị tổng quát.
- [886. Possible Bipartition](#p0886): dùng tô hai màu để chia nhóm.
- [3372. Maximize the Number of Target Nodes After Connecting Trees I](#p3372): phiên bản "khoảng cách không quá k".

### Bài liên quan (cùng tag)

- [100. Same Tree](13-cay-nhi-phan.md#p0100) (Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](13-cay-nhi-phan.md#p0101) (Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](13-cay-nhi-phan.md#p0104) (Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](13-cay-nhi-phan.md#p0111) (Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](13-cay-nhi-phan.md#p0112) (Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](13-cay-nhi-phan.md#p0116) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p3377"></a>3377. Digit Operations to Make Two Integers Equal

**Độ khó:** Trung bình · **Tag:** Math, Graph Theory, Heap (Priority Queue), Number Theory, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/) · [Lời giải 4 ngôn ngữ](../../medium/3377-digit-operations-to-make-two-integers-equal/)

### Bài toán hỏi gì

Biến số `n` thành số `m` (cùng số chữ số) bằng cách mỗi bước tăng một chữ số khác 9 lên 1 hoặc giảm một chữ số khác 0 xuống 1. Không lúc nào được đi qua số nguyên tố, kể cả lúc đầu. Chi phí là **tổng mọi giá trị** mà số đó đã đi qua (tính cả `n` ban đầu). Tìm chi phí nhỏ nhất hoặc `-1`.

### Cách nghĩ

- **Ngây thơ:** BFS theo số bước. Nhưng BFS tối ưu **số bước**, còn ở đây chi phí là tổng giá trị: đi vòng qua các số nhỏ có thể rẻ hơn đi thẳng qua các số lớn.
- **Mô hình hóa:** mỗi số là một **đỉnh**; tăng/giảm một chữ số là một **cạnh**. Các số nguyên tố là đỉnh bị cấm, loại khỏi đồ thị.
- **Câu hỏi then chốt:** chi phí nằm ở đâu? Ở **đỉnh**, không ở cạnh: bước vào số `y` thì cộng `y`. Ta chuyển trọng số đỉnh thành trọng số cạnh: cạnh đi **vào** `y` có trọng số `y`, và khoảng cách xuất phát là `dist[n] = n` (vì `n` cũng được tính).
- Mọi trọng số không âm, số đỉnh nhỏ (dưới 10^4), nên **Dijkstra** là công cụ đúng.
- Kiểm tra nguyên tố nhanh cho mọi số bằng **sàng Eratosthenes** một lần.
- Ta giữ cố định số chữ số của `n`, nên chữ số đầu có thể giảm về 0 (số chỉ có thêm số 0 đứng đầu).

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên.
- Sàng Eratosthenes.
- Tách chữ số bằng `x / 10^p % 10`.

### Ý tưởng và sơ đồ

Với `n = 10`, `m = 12`: đi thẳng `10 → 11 → 12` bị chặn vì 11 là số nguyên tố. Đường tốt nhất:

```mermaid
flowchart LR
    A["10<br/>dist = 10"] -- "+10" --> B["20<br/>dist = 30"]
    B -- "+1" --> C["21<br/>dist = 51"]
    C -- "+1" --> D["22<br/>dist = 73"]
    D -- "-10" --> E(["12<br/>dist = 85"])
    A -.->|"+1: 11 nguyên tố, cấm"| X["11"]
```

Một bước của Dijkstra:

```mermaid
flowchart TD
    P["Lấy (d, x) nhỏ nhất khỏi heap"] --> Q{"d > dist[x]?"}
    Q -- "Có, bản cũ" --> P
    Q -- "Không" --> M{"x == m?"}
    M -- "Có" --> R(["Trả về d"])
    M -- "Không" --> N["Với mỗi chữ số: thử x + 10^p và x - 10^p"]
    N --> C{"y không nguyên tố và d + y < dist[y]?"}
    C -- "Có" --> U["dist[y] = d + y, đẩy vào heap"]
    U --> P
    C -- "Không" --> P
```

### Các bước giải

1. Gọi `d` là số chữ số của `n`; sàng nguyên tố cho mọi số dưới `10^d`.
2. Nếu `n` hoặc `m` là số nguyên tố, trả về `-1`.
3. Dijkstra từ `n` với `dist[n] = n`. Từ `x`, với mỗi vị trí `p`: nếu chữ số < 9 thử `x + 10^p`, nếu chữ số > 0 thử `x - 10^p`; bỏ số nguyên tố; chi phí mới là `dist[x] + y`.
4. Khi lấy `m` ra khỏi heap thì trả về khoảng cách của nó; nếu heap rỗng mà chưa tới, trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(V log V) với V = 10^d ≤ 10^4 đỉnh, mỗi đỉnh có tối đa 2d cạnh.
- **Bộ nhớ:** O(V) cho sàng, mảng khoảng cách và heap.

### Sau bài này bạn nên biết

- **Trọng số trên đỉnh** chuyển thành trọng số trên cạnh đi vào đỉnh đó; nhớ cộng trọng số của đỉnh xuất phát.
- BFS chỉ đúng khi mọi bước có cùng chi phí; chi phí khác nhau thì dùng Dijkstra.
- Đỉnh bị cấm (ở đây là số nguyên tố) chỉ đơn giản là bị loại khỏi đồ thị; kiểm tra cả điểm đầu và điểm cuối.
- Dạng "biến đổi từng chữ số" thường là đồ thị ngầm: sinh láng giềng khi cần, không dựng trước.

### Bài nâng cao gợi ý

- [752. Open the Lock](#p0752): đồ thị ngầm trên các tổ hợp chữ số, có trạng thái bị cấm (dùng BFS).
- [743. Network Delay Time](#p0743): Dijkstra cơ bản.
- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes.
- [1631. Path With Minimum Effort](#p1631): Dijkstra với cách tính chi phí đường đi khác thường.

### Bài liên quan (cùng tag)

- [743. Network Delay Time](#p0743) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [882. Reachable Nodes In Subdivided Graph](#p0882) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Graph Theory, Heap (Priority Queue), Shortest Path)
- [1786. Number of Restricted Paths From First to Last Node](#p1786) (Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3387"></a>3387. Maximize Amount After Two Days of Conversions

**Độ khó:** Trung bình · **Tag:** Array, String, Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/) · [Lời giải 4 ngôn ngữ](../../medium/3387-maximize-amount-after-two-days-of-conversions/)

### Bài toán hỏi gì

Bắt đầu với 1 đơn vị của một đồng tiền. Ngày thứ nhất được đổi tiền theo các cặp tỉ giá của ngày 1 (mỗi cặp đổi được cả hai chiều, chiều ngược dùng tỉ giá nghịch đảo), ngày thứ hai đổi theo các cặp của ngày 2, mỗi ngày đổi bao nhiêu lần cũng được. Hỏi cuối ngày 2 có thể cầm nhiều nhất bao nhiêu đơn vị đồng tiền ban đầu.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi đổi tiền trong ngày 1 rồi mọi chuỗi trong ngày 2. Số đường đi có thể bùng nổ, và còn có chu trình.
- **Quan sát 1:** đề bảo đảm tỉ giá **nhất quán**, không có vòng đổi nào sinh lời. Khi đó số tiền `c` đổi được từ đồng gốc **không phụ thuộc đường đi**: mọi đường từ gốc đến `c` cho cùng một tích tỉ giá. Vậy một lần DFS/BFS từ đồng gốc là đủ để gán cho mỗi đồng tiền `v1[c]` = số đơn vị `c` mua được bằng 1 đơn vị gốc trong ngày 1.
- **Quan sát 2:** đổi lung tung trong ngày 1 rồi dừng ở đâu đó cũng chỉ là "dừng ở đồng `c`". Ngày 2 phải quay về đồng gốc từ `c`. Trong ngày 2, 1 đơn vị gốc mua được `v2[c]` đơn vị `c`, nên 1 đơn vị `c` đổi về được `1 / v2[c]` đơn vị gốc.
- **Kết luận:** đáp án = `max(1, max_c v1[c] / v2[c])` với `c` xuất hiện trong cả hai thành phần liên thông chứa đồng gốc. Bài toán đồ thị "tối ưu đường đi" biến thành hai lần duyệt đơn giản và một phép chia.

### Kiến thức cần có trước

- Duyệt đồ thị DFS/BFS với danh sách kề.
- Đồ thị có trọng số nhân: cạnh ngược mang trọng số nghịch đảo, như trong [399. Evaluate Division](#p0399).
- Tính chất "nhất quán" (không có chu trình lời) giúp giá trị mỗi đỉnh là duy nhất.

### Ý tưởng và sơ đồ

Ví dụ: gốc `EUR`. Ngày 1: `EUR→USD` 2.0, `USD→JPY` 3.0. Ngày 2: `JPY→USD` 4.0, `USD→CHF` 5.0, `CHF→EUR` 6.0.

```mermaid
flowchart LR
    subgraph D1["Ngày 1: v1"]
        E1["EUR = 1"] -- "x2" --> U1["USD = 2"] -- "x3" --> J1["JPY = 6"]
    end
    subgraph D2["Ngày 2: v2 (EUR mua được)"]
        E2["EUR = 1"] -- "x1/6" --> C2["CHF = 1/6"] -- "x1/5" --> U2["USD = 1/30"] -- "x1/4" --> J2["JPY = 1/120"]
    end
```

Tỉ số `v1[c] / v2[c]` cho từng đồng chung:

```mermaid
flowchart TD
    A["EUR: 1 / 1 = 1"] --> M{"Lấy lớn nhất"}
    B["USD: 2 / (1/30) = 60"] --> M
    C["JPY: 6 / (1/120) = 720"] --> M
    M --> R(["Đáp án 720"])
```

Đường đi thật: EUR → USD → JPY (được 6 JPY) trong ngày 1, rồi JPY → USD → CHF → EUR trong ngày 2: 6 · 4 · 5 · 6 = 720.

### Các bước giải

1. Với mỗi ngày, dựng danh sách kề: cạnh `a → b` trọng số `r`, cạnh `b → a` trọng số `1/r`.
2. DFS từ đồng gốc, gán `value[gốc] = 1`, `value[next] = value[cur] · r`.
3. Với mỗi đồng `c` có trong cả `v1` và `v2`, tính `v1[c] / v2[c]`.
4. Trả về giá trị lớn nhất (tối thiểu là 1, ứng với không đổi gì).

### Độ phức tạp

- **Thời gian:** O(n + m), với n, m là số cặp của hai ngày.
- **Bộ nhớ:** O(n + m) cho đồ thị và bảng giá trị.

### Sau bài này bạn nên biết

- Khi đồ thị tỉ lệ **nhất quán**, "đường tốt nhất" trùng với "đường bất kỳ": không cần Dijkstra hay Bellman-Ford.
- Bài hai giai đoạn thường tách được tại **điểm nối** (ở đây là đồng tiền cầm lúc chuyển ngày): tính riêng mỗi giai đoạn rồi ghép.
- Quay ngược một giai đoạn bằng nghịch đảo: "từ `c` về gốc" = `1 / (từ gốc đến c)`.
- So sánh số thực trong test cần sai số; đừng so bằng tuyệt đối.

### Bài nâng cao gợi ý

- [399. Evaluate Division](#p0399): cùng mô hình tỉ lệ trên đồ thị, trả lời nhiều truy vấn.
- [1514. Path with Maximum Probability](#p1514): tích trọng số nhưng không nhất quán, phải dùng Dijkstra biến thể.
- [787. Cheapest Flights Within K Stops](#p0787): tối ưu đường đi có ràng buộc số bước, cần DP/Bellman-Ford.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, String)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Breadth-First Search, Depth-First Search, Graph Theory)
- [332. Reconstruct Itinerary](#p0332) (Array, Depth-First Search, Graph Theory, String)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, String)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, String)
- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p3419"></a>3419. Minimize the Maximum Edge Weight of Graph

**Độ khó:** Trung bình · **Tag:** Binary Search, Depth-First Search, Breadth-First Search, Graph Theory, Shortest Path · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/) · [Lời giải 4 ngôn ngữ](../../medium/3419-minimize-the-maximum-edge-weight-of-graph/)

### Bài toán hỏi gì

Cho một đồ thị có hướng, mỗi cạnh có trọng số. Ta được xóa bớt cạnh sao cho từ mọi đỉnh vẫn đi được tới đỉnh 0, và mỗi đỉnh giữ lại không quá `threshold` cạnh đi ra. Hỏi trọng số lớn nhất trong các cạnh còn lại nhỏ nhất có thể là bao nhiêu (hoặc `-1` nếu không làm được).

### Cách nghĩ

- **Ngây thơ:** thử mọi tập cạnh giữ lại, kiểm tra hai điều kiện: số tập con là `2^E`, không khả thi.
- **Câu hỏi then chốt thứ nhất:** điều kiện `threshold` có thật sự ràng buộc gì không? Giả sử mọi đỉnh đến được 0 bằng các cạnh nặng không quá `W`. Đảo chiều các cạnh rồi BFS từ 0, ta được một **cây** gốc 0; mỗi đỉnh khác 0 chỉ cần giữ đúng **một** cạnh đi ra (cạnh nối với cha trong cây). Vì `threshold >= 1`, ràng buộc bậc ra luôn thỏa. Vậy `threshold` là "mồi nhử", có thể bỏ qua.
- **Câu hỏi then chốt thứ hai:** bài còn lại là "tìm `W` nhỏ nhất để mọi đỉnh tới được 0 chỉ bằng các cạnh nặng ≤ `W`". Nếu `W` làm được thì mọi giá trị lớn hơn cũng làm được, tức là có tính **đơn điệu**: tìm kiếm nhị phân trên đáp án.
- **Kiểm tra một `W`:** "mọi đỉnh tới được 0" trên đồ thị gốc tương đương "0 tới được mọi đỉnh" trên đồ thị **đảo chiều**. Một lần BFS từ 0 là đủ, thay vì BFS từ từng đỉnh.
- Một cách khác cùng độ phức tạp: Dijkstra biến thể tối thiểu hóa cạnh lớn nhất trên đường đi (bottleneck path) từ 0 trên đồ thị đảo. Tìm kiếm nhị phân + BFS dễ viết hơn và không cần hàng đợi ưu tiên.

### Kiến thức cần có trước

- BFS/DFS trên đồ thị có hướng, danh sách kề.
- Mẹo đảo chiều cạnh: "nhiều nguồn tới một đích" thành "một nguồn tới nhiều đích".
- Tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu.

### Ý tưởng và sơ đồ

Ví dụ: cạnh `1→2 (1)`, `1→3 (3)`, `1→4 (5)`, `2→3 (2)`, `3→4 (2)`, `4→0 (1)`. Đảo chiều rồi thử `W = 2`:

```mermaid
flowchart LR
    Z["0"] -- "4→0, w=1" --> D["4"]
    D -- "3→4, w=2" --> C["3"]
    C -- "2→3, w=2" --> B["2"]
    B -- "1→2, w=1" --> A["1"]
```

BFS từ 0 chỉ qua cạnh nặng ≤ 2 thăm đủ 5 đỉnh, nên `W = 2` đạt. Với `W = 1`, từ 4 không đi tiếp được (cạnh `3→4` nặng 2), nên thất bại. Đáp án là 2. Mỗi đỉnh trong cây BFS chỉ giữ một cạnh ra, đúng như lập luận về `threshold`.

Vòng tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["Sắp xếp các trọng số khác nhau"] --> M["Chọn W ở giữa khoảng"]
    M --> B["BFS từ 0 trên đồ thị đảo,<br/>chỉ dùng cạnh có w ≤ W"]
    B --> Q{"Thăm đủ n đỉnh?"}
    Q -- "Có" --> L["Ghi nhận W,<br/>thử nửa nhỏ hơn"]
    Q -- "Không" --> R["Thử nửa lớn hơn"]
    L --> M
    R --> M
```

### Các bước giải

1. Dựng danh sách kề đảo chiều: với cạnh `a → b` trọng số `w`, thêm `b → a`.
2. Lấy các trọng số khác nhau và sắp xếp.
3. Tìm kiếm nhị phân trên danh sách đó; với mỗi `W`, BFS từ 0 qua các cạnh đảo có trọng số ≤ `W` và đếm số đỉnh thăm được.
4. Trả về `W` nhỏ nhất thăm đủ `n` đỉnh, hoặc `-1` nếu ngay cả trọng số lớn nhất cũng không đủ.

### Độ phức tạp

- **Thời gian:** O((n + E) log E): log E lần BFS, mỗi lần O(n + E).
- **Bộ nhớ:** O(n + E) cho danh sách kề.

### Sau bài này bạn nên biết

- Đọc kỹ ràng buộc "trông có vẻ khó": ở đây `threshold` không ảnh hưởng nhờ lập luận cây BFS. Hãy tự hỏi "nghiệm tối ưu có dạng đặc biệt nào không?".
- "Tối thiểu hóa giá trị lớn nhất" (minimax) gần như luôn gợi ý tìm kiếm nhị phân trên đáp án, hoặc Dijkstra/Kruskal biến thể.
- Đảo chiều đồ thị để biến bài "mọi đỉnh tới đích" thành một lần duyệt từ đích.

### Bài nâng cao gợi ý

- [1631. Path With Minimum Effort](#p1631): minimax trên lưới, giải bằng tìm kiếm nhị phân + BFS hoặc Dijkstra biến thể.
- [778. Swim in Rising Water](#p0778): cùng ý "ngưỡng nhỏ nhất để hai điểm liên thông".
- [1584. Min Cost to Connect All Points](#p1584): cây khung nhỏ nhất, nơi cạnh lớn nhất trên đường đi cũng là nhỏ nhất có thể.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [743. Network Delay Time](#p0743) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [787. Cheapest Flights Within K Stops](#p0787) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [3123. Find Edges in Shortest Paths](#p3123) (Breadth-First Search, Depth-First Search, Graph Theory, Shortest Path)
- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p3435"></a>3435. Frequencies of Shortest Supersequences

**Độ khó:** Khó · **Tag:** Array, String, Bit Manipulation, Graph Theory, Topological Sort, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/frequencies-of-shortest-supersequences/) · [Lời giải 4 ngôn ngữ](../../hard/3435-frequencies-of-shortest-supersequences/)

### Bài toán hỏi gì

Cho một danh sách từ, mỗi từ dài đúng hai chữ cái, tổng cộng không quá 16 chữ cái khác nhau. Xét các chuỗi ngắn nhất chứa mọi từ như một dãy con. Trả về các bảng tần suất chữ cái (26 số) của những chuỗi đó, mỗi bảng khác nhau một lần.

### Cách nghĩ

- **Mô hình đồ thị:** từ `"xy"` đòi hỏi có một `x` đứng trước một `y`: coi là cạnh `x → y` trên đồ thị các chữ cái. Từ `"xx"` là khuyên (self-loop): `x` phải xuất hiện ít nhất hai lần.
- **Mỗi chữ cái dùng nhiều nhất hai lần là đủ:** nếu một chữ cái đứng cả ở **đầu** và **cuối** chuỗi, mọi cạnh liên quan tới nó đều thỏa (nó đứng trước mọi thứ và sau mọi thứ).
- **Những chữ cái chỉ dùng một lần** (gọi là tập `S`): giữa hai chữ cái trong `S`, mỗi cạnh ép thứ tự tương đối của chúng, nên đồ thị con trên `S` phải **không có chu trình** (kể cả không có khuyên). Ngược lại, nếu `S` không có chu trình thì viết: các chữ cái gấp đôi, rồi `S` theo thứ tự tô-pô, rồi các chữ cái gấp đôi lần nữa. Chuỗi này chứa mọi từ.
- Độ dài chuỗi là `2 × (số chữ cái) - |S|`. Chuỗi ngắn nhất ứng với **tập `S` không chu trình lớn nhất**, và mỗi tập như vậy cho đúng một bảng tần suất (1 cho chữ trong `S`, 2 cho chữ còn lại).
- **16 chữ cái là gợi ý bitmask:** `2^16 = 65536` tập con. Kiểm tra không chu trình bằng DP: tập `mask` không chu trình khi nó có một **đỉnh chìm** `v` (không có cạnh ra tới đỉnh khác trong `mask`, có thể xếp cuối) và `mask` bỏ `v` cũng không chu trình.

### Kiến thức cần có trước

- Sắp xếp tô-pô và nhận biết chu trình: [207. Course Schedule](#p0207).
- DP trên tập con bằng bitmask.
- Dãy con chung / chuỗi chứa dãy con: [1092. Shortest Common Supersequence](10-quy-hoach-dong.md#p1092).

### Ý tưởng và sơ đồ

Ví dụ `["ab", "ba"]`: đồ thị có chu trình `a → b → a`, nên không thể cả hai chữ cùng dùng một lần.

```mermaid
flowchart LR
    A["a"] -- "ab" --> B["b"]
    B -- "ba" --> A
```

```mermaid
flowchart TD
    S["Tập dùng một lần S"] --> S1["S = {a, b}: có chu trình, loại"]
    S --> S2["S = {a}: b gấp đôi<br/>chuỗi 'bab', tần suất a=1, b=2"]
    S --> S3["S = {b}: a gấp đôi<br/>chuỗi 'aba', tần suất a=2, b=1"]
    S2 --> R(["Hai bảng tần suất khác nhau, độ dài 3"])
    S3 --> R
```

DP kiểm tra không chu trình cho một `mask`:

```mermaid
flowchart TD
    M["mask"] --> F{"Có v trong mask với<br/>out[v] AND mask = 0 ?"}
    F -- "Có" --> G{"dag[mask bỏ v] ?"}
    G -- "Đúng" --> T(["dag[mask] = đúng"])
    G -- "Sai" --> F2["Thử v khác"]
    F -- "Không còn v nào" --> N(["dag[mask] = sai"])
    F2 --> F
```

### Các bước giải

1. Đánh số các chữ cái xuất hiện `0..m-1`; `out[u]` là bitmask các chữ phải đứng sau `u` (khuyên đặt bit của chính `u`).
2. `dag[0] = đúng`; với mỗi `mask`, `dag[mask]` đúng nếu có `v` trong `mask` thỏa `out[v] & mask == 0` và `dag[mask ^ (1 << v)]`.
3. Tìm kích thước lớn nhất của một `mask` có `dag` đúng.
4. Với mỗi `mask` đúng kích thước đó, lập bảng 26 số: 1 cho chữ trong `mask`, 2 cho chữ xuất hiện nhưng ngoài `mask`, 0 cho chữ không xuất hiện.

### Độ phức tạp

- **Thời gian:** O(2^m × m) với `m ≤ 16`, khoảng 10^6 phép.
- **Bộ nhớ:** O(2^m).

### Sau bài này bạn nên biết

- Ràng buộc "x trước y" là cạnh đồ thị; "xếp được một lần" là "không chu trình".
- Một phần tử đặt ở cả hai đầu thỏa mọi ràng buộc thứ tự với nó: mẹo quan trọng để chặn số lần xuất hiện.
- Số phần tử ≤ 16 hoặc 20 gần như luôn gợi ý DP bitmask; "đồ thị con không chu trình" kiểm tra được bằng cách bóc đỉnh chìm.

### Bài nâng cao gợi ý

- [1092. Shortest Common Supersequence](10-quy-hoach-dong.md#p1092): chuỗi chung ngắn nhất cho hai chuỗi bằng DP LCS.
- [210. Course Schedule II](#p0210): in ra thứ tự tô-pô, chính là cách dựng phần giữa của chuỗi.
- [1494. Parallel Courses II](10-quy-hoach-dong.md#p1494): DP bitmask trên tập môn học có ràng buộc tiên quyết.

### Bài liên quan (cùng tag)

- [2115. Find All Possible Recipes from Given Supplies](#p2115) (Array, Graph Theory, String, Topological Sort)
- [2246. Longest Path With Different Adjacent Characters](13-cay-nhi-phan.md#p2246) (Array, Graph Theory, String, Topological Sort)
- [2306. Naming a Company](01-mang-va-bang-bam.md#p2306) (Array, Bit Manipulation, Enumeration, String)
- [3530. Maximum Profit from Valid Topological Order in DAG](10-quy-hoach-dong.md#p3530) (Array, Bit Manipulation, Graph Theory, Topological Sort)
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318) (Array, Bit Manipulation, String)
- [329. Longest Increasing Path in a Matrix](#p0329) (Array, Graph Theory, Topological Sort)

---

## <a id="p3493"></a>3493. Properties Graph

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/properties-graph/) · [Lời giải 4 ngôn ngữ](../../medium/3493-properties-graph/)

### Bài toán hỏi gì

Mỗi hàng của ma trận `properties` là một đỉnh. Hai đỉnh được nối cạnh nếu hai hàng có **ít nhất `k` giá trị khác nhau chung**. Hãy đếm số thành phần liên thông của đồ thị đó.

### Cách nghĩ

- Đồ thị không được cho sẵn, ta phải **tự dựng cạnh** từ định nghĩa. Với tối đa 100 hàng, mỗi hàng 100 giá trị, kiểm tra mọi cặp hàng là chấp nhận được: khoảng 5·10^3 cặp, mỗi cặp tốn cỡ 100 phép so sánh.
- **Chữ "khác nhau" là cái bẫy:** hàng `[1, 1]` và `[1, 1]` chỉ chung **một** giá trị khác nhau (là 1), không phải hai. Đổi mỗi hàng thành tập hợp là cách tự nhiên loại trùng lặp; khi đó số giá trị chung chính là kích thước giao của hai tập.
- **Đếm thành phần liên thông:** có thể dựng danh sách kề rồi DFS/BFS, nhưng union-find gọn hơn: bắt đầu với `n` thành phần, mỗi lần hợp nhất thành công hai gốc khác nhau thì giảm đi 1.
- Nếu giá trị nhỏ (1..100), có thể dùng bitset 100 bit cho mỗi hàng và đếm bit của phép AND, nhanh hơn nữa; nhưng tập hợp là đủ.

### Kiến thức cần có trước

- Tập hợp (set) và phép giao.
- Union-find (disjoint set union) với nén đường đi.
- Đếm thành phần liên thông: [547. Number of Provinces](#p0547).

### Ý tưởng và sơ đồ

Ví dụ `properties = [[1,2],[1,1],[3,4],[4,5],[5,6],[7,7]]`, `k = 1`. Các tập: `{1,2}, {1}, {3,4}, {4,5}, {5,6}, {7}`.

```mermaid
flowchart LR
    A["0: {1,2}"] --- B["1: {1}"]
    C["2: {3,4}"] --- D["3: {4,5}"]
    D --- E["4: {5,6}"]
    F["5: {7}"]
```

Có ba thành phần: `{0,1}`, `{2,3,4}`, `{5}`. Để ý cặp 2 và 4 không chung giá trị nào nhưng vẫn cùng thành phần qua đỉnh 3: đó là lý do cần union-find (tính bắc cầu) chứ không chỉ đếm cạnh.

Quy trình:

```mermaid
flowchart TD
    S["Đổi mỗi hàng thành tập"] --> C["components = n"]
    C --> P["Với mỗi cặp i < j"]
    P --> Q{"|tập i ∩ tập j| >= k ?"}
    Q -- "Không" --> P
    Q -- "Có" --> U{"find(i) khác find(j) ?"}
    U -- "Có" --> M["union, components - 1"] --> P
    U -- "Không" --> P
    P -- "Hết cặp" --> R(["Trả về components"])
```

### Các bước giải

1. Chuyển mỗi hàng thành một tập giá trị.
2. Khởi tạo union-find với `n` phần tử và `components = n`.
3. Với mọi cặp `i < j`, đếm số giá trị chung; nếu ≥ `k` thì hợp nhất, giảm `components` khi hai gốc khác nhau.
4. Trả về `components`.

### Độ phức tạp

- **Thời gian:** O(n² · m): mỗi cặp hàng tốn O(m) để giao hai tập; union-find gần như hằng số.
- **Bộ nhớ:** O(n · m) cho các tập.

### Sau bài này bạn nên biết

- Khi đồ thị được định nghĩa ngầm bằng một điều kiện trên cặp đỉnh và `n` nhỏ, cứ duyệt mọi cặp.
- Đọc kỹ chữ "distinct": loại trùng lặp trước khi đếm.
- Union-find là công cụ gọn nhất để đếm thành phần khi cạnh đến từng cái một.
- Với giá trị trong miền nhỏ, bitset + đếm bit thay cho giao tập là tối ưu hằng số đáng nhớ.

### Bài nâng cao gợi ý

- [547. Number of Provinces](#p0547): đếm thành phần liên thông từ ma trận kề.
- [1971. Find if Path Exists in Graph](#p1971): union-find hoặc BFS cơ bản để kiểm tra liên thông.
- [952. Largest Component Size by Common Factor](#p0952): cạnh cũng định nghĩa bằng "có chung một thứ" (ước số), nhưng `n` lớn nên phải nối qua các thừa số thay vì duyệt mọi cặp.

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](#p0924) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](#p0928) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [2368. Reachable Nodes With Restrictions](#p2368) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Hash Table, Union-Find)
- [399. Evaluate Division](#p0399) (Array, Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [721. Accounts Merge](#p0721) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)
- [839. Similar String Groups](#p0839) (Array, Breadth-First Search, Depth-First Search, Hash Table, Union-Find)

---

## <a id="p3528"></a>3528. Unit Conversion I

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Breadth-First Search, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/unit-conversion-i/) · [Lời giải 4 ngôn ngữ](../../medium/3528-unit-conversion-i/)

### Bài toán hỏi gì

Có `n` loại đơn vị và `n - 1` quy tắc đổi, mỗi quy tắc cho biết một đơn vị loại nguồn bằng bao nhiêu đơn vị loại đích. Từ loại 0 có thể đổi sang mọi loại khác theo đúng một cách. Với mỗi loại `i`, tính một đơn vị loại 0 bằng bao nhiêu đơn vị loại `i`, modulo 10^9 + 7.

### Cách nghĩ

- **Mô hình hóa:** mỗi loại đơn vị là một đỉnh, mỗi quy tắc là một cạnh có trọng số (hệ số). `n` đỉnh, `n - 1` cạnh và mọi đỉnh đi tới được từ 0: đó là **cây gốc 0**.
- **Hệ số nhân dọc đường đi:** nếu 1 đơn vị loại 0 bằng `a` đơn vị loại `u`, và 1 `u` bằng `f` đơn vị `v`, thì 1 đơn vị loại 0 bằng `a·f` đơn vị `v`. Vậy đáp án của một đỉnh là **tích các hệ số** trên đường từ gốc tới nó.
- Trong cây, đường từ gốc là duy nhất, nên chỉ cần một lần BFS (hoặc DFS) từ gốc, tính đáp án của con từ đáp án của cha. Không cần thuật toán đường đi ngắn nhất.
- **Bẫy tràn số:** tích hai số dưới 10^9 + 7 vượt 32 bit, và trong JavaScript còn vượt độ chính xác 2^53 của kiểu `number`. C# nhân trong `long`, JS/TS dùng `BigInt` cho phép nhân.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- BFS/DFS trên cây từ gốc.
- Nhân modulo an toàn (tránh tràn số).

### Ý tưởng và sơ đồ

Ví dụ quy tắc `0 → 1 (×2)`, `0 → 2 (×3)`, `1 → 3 (×4)`, `1 → 4 (×5)`:

```mermaid
flowchart TD
    N0["Loại 0: 1"] -- "×2" --> N1["Loại 1: 2"]
    N0 -- "×3" --> N2["Loại 2: 3"]
    N1 -- "×4" --> N3["Loại 3: 8"]
    N1 -- "×5" --> N4["Loại 4: 10"]
```

Mỗi bước BFS:

```mermaid
flowchart LR
    Q["Lấy u khỏi hàng đợi"] --> E["Với mỗi cạnh u → v hệ số f"]
    E --> S["ans[v] = ans[u]·f mod 10^9+7"]
    S --> P["Đẩy v vào hàng đợi"]
    P --> Q
```

### Các bước giải

1. Dựng danh sách kề `nguồn → (đích, hệ số)`.
2. Gán `ans[0] = 1`, BFS từ 0.
3. Với mỗi cạnh `u → v` hệ số `f`: `ans[v] = ans[u]·f mod 10^9 + 7`, đẩy `v` vào hàng đợi.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và cạnh xét một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Đổi đơn vị", "tỷ giá", "tỷ lệ" là đồ thị có trọng số nhân; đáp án là tích trọng số dọc đường đi.
- Khi đồ thị là cây, giá trị của đỉnh con suy ra trực tiếp từ đỉnh cha: một lần duyệt là đủ.
- Phép nhân modulo trong JavaScript cần `BigInt` (hoặc tách số) khi hai thừa số có thể gần 10^9.

### Bài nâng cao gợi ý

- [399. Evaluate Division](#p0399): đồ thị tỷ lệ tổng quát hơn (không phải cây, có cạnh ngược), trả lời truy vấn tỷ số.
- [1466. Reorder Routes to Make All Paths Lead to the City Zero](#p1466): duyệt cây từ gốc 0 với cạnh có hướng.
- [1971. Find if Path Exists in Graph](#p1971): BFS/DFS cơ bản trên đồ thị.

### Bài liên quan (cùng tag)

- [133. Clone Graph](#p0133) (Breadth-First Search, Depth-First Search, Graph Theory)
- [207. Course Schedule](#p0207) (Breadth-First Search, Depth-First Search, Graph Theory)
- [210. Course Schedule II](#p0210) (Breadth-First Search, Depth-First Search, Graph Theory)
- [310. Minimum Height Trees](#p0310) (Breadth-First Search, Depth-First Search, Graph Theory)
- [329. Longest Increasing Path in a Matrix](#p0329) (Breadth-First Search, Depth-First Search, Graph Theory)
- [399. Evaluate Division](#p0399) (Breadth-First Search, Depth-First Search, Graph Theory)

---

## <a id="p3552"></a>3552. Grid Teleportation Traversal

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/grid-teleportation-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/3552-grid-teleportation-traversal/)

### Bài toán hỏi gì

Đi từ ô góc trên trái tới ô góc dưới phải của một lưới có tường. Mỗi bước sang ô kề tốn 1; đứng trên ô có chữ cái thì được dịch chuyển miễn phí tới mọi ô khác cùng chữ, nhưng **mỗi chữ chỉ dùng cổng một lần** trong cả hành trình. Trả về số bước ít nhất, hoặc -1.

### Cách nghĩ

- **Ngây thơ:** đưa tập chữ đã dùng vào trạng thái `(ô, tập chữ)`: tới 2^26 tập, không khả thi.
- **Nhìn trọng số cạnh:** bước đi tốn 1, dịch chuyển tốn 0. Đồ thị chỉ có trọng số 0 và 1, nên **BFS 0-1** (deque: cạnh 0 đẩy lên đầu, cạnh 1 đẩy xuống cuối) cho đường ngắn nhất như Dijkstra nhưng nhanh hơn.
- **Câu hỏi mở khóa:** có thật cần nhớ tập chữ đã dùng? BFS 0-1 lấy các ô ra theo khoảng cách **không giảm**. Lần đầu tiên một ô mang chữ `L` được lấy ra là thời điểm sớm nhất có thể dùng cổng `L`. Dùng ngay khi đó, mọi ô chữ `L` nhận khoảng cách `d` nhỏ nhất mà cổng `L` có thể cho. Dùng cổng muộn hơn chỉ cho khoảng cách lớn hơn, nên không bao giờ có lợi.
- Vậy chỉ cần một mảng `used` toàn cục: chữ nào "bắn" rồi thì thôi. Trạng thái trở lại chỉ là ô, O(m·n).
- Đây cũng là mẹo trong bài Jump Game IV: sau khi dùng nhóm giá trị bằng nhau thì xóa nhóm đó.

### Kiến thức cần có trước

- BFS trên lưới, BFS 0-1 với deque.
- Ý tưởng Dijkstra: đỉnh lấy ra theo thứ tự khoảng cách tăng dần.
- Gom ô theo chữ bằng bảng băm.

### Ý tưởng và sơ đồ

Ví dụ lưới `["A..", ".A.", "..."]`: ô xuất phát là `A`, dịch chuyển miễn phí tới `(1,1)`, rồi đi 2 bước tới `(2,2)`.

```mermaid
flowchart LR
    S["(0,0) chữ A<br/>d = 0"] -- "cổng A, chi phí 0" --> T["(1,1) chữ A<br/>d = 0"]
    T -- "bước, +1" --> U["(1,2) hoặc (2,1)<br/>d = 1"]
    U -- "bước, +1" --> G(["(2,2)<br/>d = 2"])
```

Vòng lặp BFS 0-1:

```mermaid
flowchart TD
    P["Lấy ô đầu deque, khoảng cách d"] --> E{"là ô đích?"}
    E -- "Có" --> R(["Trả về d"])
    E -- "Không" --> L{"chữ cái chưa dùng?"}
    L -- "Có" --> T["đánh dấu used<br/>mọi ô cùng chữ: d, đẩy lên ĐẦU"]
    L -- "Không" --> N["4 ô kề không phải tường:<br/>d + 1, đẩy xuống CUỐI"]
    T --> N
    N --> P
```

### Các bước giải

1. Gom tọa độ các ô theo từng chữ cái.
2. `dist` khởi tạo vô cực, `dist[0][0] = 0`, deque chứa ô xuất phát.
3. Lấy ô đầu deque; nếu là đích thì trả về khoảng cách.
4. Nếu ô mang chữ chưa dùng: đánh dấu, cập nhật mọi ô cùng chữ với khoảng cách hiện tại và đẩy lên đầu.
5. Cập nhật 4 ô kề không phải tường với `d + 1`, đẩy xuống cuối.
6. Deque rỗng mà chưa tới đích thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(m·n): mỗi chữ cái chỉ bắn một lần, mỗi ô được nới lỏng số lần hằng số.
- **Bộ nhớ:** O(m·n) cho `dist`, deque và danh sách cổng.

### Sau bài này bạn nên biết

- Đồ thị trọng số 0/1 thì dùng BFS 0-1 thay cho Dijkstra.
- Ràng buộc "chỉ dùng một lần" đôi khi không cần đưa vào trạng thái, nếu chứng minh được lần dùng đầu tiên luôn tốt nhất.
- Ô xuất phát cũng có thể là cổng; xử lý tự nhiên vì nó được lấy ra đầu tiên.

### Bài nâng cao gợi ý

- [1345. Jump Game IV](#p1345): dịch chuyển tới các chỉ số cùng giá trị, cùng mẹo "dùng xong thì xóa nhóm".
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290): BFS 0-1 kinh điển trên lưới.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): khi tài nguyên giới hạn thật sự phải nằm trong trạng thái BFS.

### Bài liên quan (cùng tag)

- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Hash Table, Matrix)
- [1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](#p1284) (Array, Breadth-First Search, Hash Table, Matrix)
- [3568. Minimum Moves to Clean the Classroom](#p3568) (Array, Breadth-First Search, Hash Table, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) (Array, Hash Table, Matrix)

---

## <a id="p3568"></a>3568. Minimum Moves to Clean the Classroom

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/) · [Lời giải 4 ngôn ngữ](../../medium/3568-minimum-moves-to-clean-the-classroom/)

### Bài toán hỏi gì

Một lưới lớp học có ô xuất phát, tối đa 10 mẩu rác, vật cản và các ô "nạp lại năng lượng". Mỗi bước đi tốn 1 đơn vị năng lượng, bước vào ô nạp thì năng lượng đầy trở lại, và hết năng lượng thì không đi tiếp được. Tìm số bước ít nhất để nhặt hết rác, hoặc -1 nếu không thể.

### Cách nghĩ

- **Đường đi ngắn nhất trên lưới, mỗi bước chi phí 1** là tín hiệu của **BFS**. Nhưng vị trí thôi chưa đủ mô tả "tình trạng" của người đi.
- **Trạng thái cần những gì?** Đang đứng ở ô nào, đã nhặt những mẩu rác nào, còn bao nhiêu năng lượng. Rác tối đa 10 nên tập đã nhặt là một **bitmask** 10 bit (1024 giá trị) — giống hệt bài "nhặt chìa khóa" kinh điển.
- **Ngây thơ:** BFS trên `(ô, mask, năng lượng)` đầy đủ: 400 ô × 1024 × 51 ≈ 20 triệu trạng thái, nặng.
- **Quan sát cắt tỉa:** hai trạng thái cùng `(ô, mask)`, cái đến **muộn hơn hoặc bằng** mà lại có **ít năng lượng hơn hoặc bằng** thì bị thống trị hoàn toàn: mọi thứ nó làm được, cái kia cũng làm được và sớm hơn. Vì BFS duyệt theo số bước tăng dần, ta chỉ cần nhớ `best[ô][mask]` = năng lượng lớn nhất đã thấy, và chỉ đưa vào hàng đợi trạng thái mới nếu nó **vượt** con số đó.
- Nhờ vậy chiều năng lượng không còn nhân trọn số trạng thái; mỗi `(ô, mask)` chỉ được "nâng cấp" vài lần.

### Kiến thức cần có trước

- BFS theo từng tầng trên lưới.
- Bitmask để biểu diễn tập con nhỏ: bật bit `1 << id`.
- BFS trên không gian trạng thái mở rộng: [864. Shortest Path to Get All Keys](#p0864).

### Ý tưởng và sơ đồ

Trạng thái và cách chuyển:

```mermaid
flowchart TD
    S["Trạng thái (ô, mask, e)"] --> Z{"e == 0 ?"}
    Z -- "Có" --> X(["Bỏ qua: không đi được"])
    Z -- "Không" --> N["Xét 4 ô kề không phải vật cản"]
    N --> E{"Ô kề là ô nạp R ?"}
    E -- "Có" --> F["e mới = năng lượng đầy"]
    E -- "Không" --> G["e mới = e - 1"]
    F --> L{"Ô kề có rác ?"}
    G --> L
    L -- "Có" --> B["bật bit của mẩu rác"]
    L -- "Không" --> C{"e mới > best[ô kề][mask] ?"}
    B --> D{"mask đầy ?"}
    D -- "Có" --> R(["Trả về số bước hiện tại"])
    D -- "Không" --> C
    C -- "Có" --> Q["Cập nhật best, đưa vào hàng đợi"]
    C -- "Không" --> K(["Bị thống trị, bỏ"])
```

Ví dụ lưới một hàng `L . R . S . L` với năng lượng 4: đi phải trước thì đến rác bên phải còn 2, không quay về ô nạp kịp. BFS tự tìm ra thứ tự tốt: sang trái nạp, nhặt rác trái, quay về nạp, rồi đi một mạch sang phải.

```mermaid
flowchart LR
    A["S (e=4)"] -- "2 bước" --> B["R: nạp, e=4"]
    B -- "2 bước" --> C["L trái, e=2"]
    C -- "2 bước" --> D["R: nạp, e=4"]
    D -- "4 bước" --> E(["L phải, e=0<br/>tổng 10 bước"])
```

Lưu ý: đến nơi với năng lượng 0 vẫn hợp lệ (nhặt được rác ngay khi bước vào), chỉ là không đi tiếp được.

### Các bước giải

1. Đánh số các ô rác, tìm ô xuất phát; không có rác thì trả về 0.
2. Khởi tạo `best` toàn -1, riêng trạng thái xuất phát mang năng lượng ban đầu.
3. BFS theo tầng; tầng thứ `t` ứng với `t` bước.
4. Với mỗi trạng thái còn năng lượng, thử 4 hướng, tính năng lượng và mask mới.
5. Mask đầy thì trả về số bước; ngược lại chỉ đẩy vào hàng đợi khi năng lượng mới lớn hơn `best`.
6. Hàng đợi rỗng mà chưa xong thì trả về -1.

### Độ phức tạp

- **Thời gian:** tệ nhất O(m · n · 2^L · E) với L ≤ 10 số rác, E năng lượng; thực tế nhỏ hơn nhiều nhờ cắt tỉa.
- **Bộ nhớ:** O(m · n · 2^L) cho mảng `best`.

### Sau bài này bạn nên biết

- Khi "vị trí" không đủ, hãy **mở rộng trạng thái** bằng những gì ảnh hưởng tới tương lai (tập đã thu thập, tài nguyên còn lại).
- Tập con nhỏ (≤ 15 phần tử) → bitmask.
- Một chiều "tài nguyên" có thể thay bằng **giá trị tốt nhất theo phần còn lại của trạng thái** nhờ lập luận thống trị: nhiều năng lượng hơn và không muộn hơn thì luôn tốt hơn.
- Kiểm tra điều kiện kết thúc ngay khi sinh trạng thái để không phải duyệt thêm một tầng.

### Bài nâng cao gợi ý

- [864. Shortest Path to Get All Keys](#p0864): BFS với bitmask chìa khóa, gần như cùng khuôn.
- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên `(đỉnh, mask đã thăm)` xuất phát từ nhiều nguồn.
- [1293. Shortest Path in a Grid with Obstacles Elimination](#p1293): thêm chiều "số lần phá vật cản còn lại", cũng cắt tỉa theo giá trị tốt nhất.

### Bài liên quan (cùng tag)

- [1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](#p1284) (Array, Bit Manipulation, Breadth-First Search, Hash Table, Matrix)
- [864. Shortest Path to Get All Keys](#p0864) (Array, Bit Manipulation, Breadth-First Search, Matrix)
- [959. Regions Cut By Slashes](#p0959) (Array, Breadth-First Search, Hash Table, Matrix)
- [2732. Find a Good Subset of the Matrix](05-toan-va-bit.md#p2732) (Array, Bit Manipulation, Hash Table, Matrix)
- [3552. Grid Teleportation Traversal](#p3552) (Array, Breadth-First Search, Hash Table, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)

---

## <a id="p3594"></a>3594. Minimum Time to Transport All Individuals

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Graph Theory, Heap (Priority Queue), Shortest Path, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/) · [Lời giải 4 ngôn ngữ](../../hard/3594-minimum-time-to-transport-all-individuals/)

### Bài toán hỏi gì

Tối đa 12 người cần qua sông bằng một chiếc thuyền chở tối đa `k` người. Mỗi chuyến mất thời gian bằng người chèo chậm nhất nhân với hệ số của "giai đoạn" hiện tại; sau chuyến đi, giai đoạn tiến thêm phần nguyên của thời gian đó (theo modulo `m`). Nếu còn người ở bờ xuất phát, một người ở bờ bên kia phải chèo thuyền về một mình, theo cùng quy tắc. Tìm tổng thời gian nhỏ nhất, hoặc `-1` nếu không thể đưa hết mọi người qua.

### Cách nghĩ

- **Ngây thơ:** thử mọi kịch bản chuyến đi bằng quay lui: cây tìm kiếm khổng lồ, lại có thể lặp vô hạn (người qua rồi về).
- **Trạng thái tối thiểu cần nhớ là gì?** Để biết tương lai, chỉ cần: ai còn ở bờ xuất phát (một **bitmask** 12 bit), giai đoạn hiện tại, và thuyền đang ở bờ nào. Thời gian đã qua không ảnh hưởng tương lai ngoài việc cộng vào tổng.
- Thời gian mỗi chuyến không âm, câu hỏi là "tổng nhỏ nhất từ trạng thái đầu tới trạng thái mọi người đã qua": **đường đi ngắn nhất**, dùng **Dijkstra**.
- **Cạnh của đồ thị:**
  - thuyền ở bờ xuất phát: chọn một tập con khác rỗng, tối đa `k` người, của những người còn lại (duyệt tập con của mask);
  - thuyền ở bờ bên kia: một người bất kỳ ở đó chèo về.
- Tách chuyến đi và chuyến về thành hai loại trạng thái giúp mỗi cạnh đơn giản (không phải ghép "tập con × người về").
- Tính sẵn `slowest[mask]` (người chậm nhất của mỗi tập) bằng cách bỏ bit thấp nhất.
- **Khi nào vô nghiệm?** Nếu `k = 1` và có từ hai người, mỗi lần chở một người qua thì chính người đó phải về: không bao giờ hết. Dijkstra tự phát hiện vì trạng thái đích không bao giờ được chạm tới.

### Kiến thức cần có trước

- Thuật toán Dijkstra với hàng đợi ưu tiên: [743. Network Delay Time](#p0743).
- Bitmask và duyệt tập con: `sub = (sub - 1) & mask`.
- Tìm đường ngắn nhất trên không gian trạng thái: [864. Shortest Path to Get All Keys](#p0864).

### Ý tưởng và sơ đồ

Mỗi trạng thái và hai loại bước chuyển:

```mermaid
stateDiagram-v2
    [*] --> BenXuatPhat: mask = tất cả, giai đoạn 0
    BenXuatPhat --> BenKia: chở tập con S (|S| ≤ k)<br/>t = slowest[S] × mul[giai đoạn]
    BenKia --> BenXuatPhat: một người r chèo về<br/>t = time[r] × mul[giai đoạn]
    BenKia --> [*]: mask = 0
```

Bài cầu kinh điển `time = [1, 2, 5, 10]`, `k = 2`, một giai đoạn với hệ số 1:

```mermaid
flowchart LR
    A["Chở 1, 2<br/>+2"] --> B["1 về<br/>+1"] --> C["Chở 5, 10<br/>+10"] --> D["2 về<br/>+2"] --> E["Chở 1, 2<br/>+2"]
    E --> R(["Tổng 17"])
```

Dijkstra tìm ra mẹo "hai người chậm nhất đi cùng nhau" mà không cần ai dạy nó.

### Các bước giải

1. Tính `slowest[mask]` và số người của mỗi mask.
2. Khởi tạo khoảng cách vô cực cho mọi `(mask, giai đoạn, bờ)`, đặt trạng thái đầu bằng 0.
3. Lấy trạng thái nhỏ nhất khỏi hàng đợi; nếu mask rỗng thì trả về khoảng cách.
4. Thuyền ở bờ xuất phát: thử mọi tập con có tối đa `k` người; ở bờ kia: thử mọi người chèo về. Giai đoạn mới là `(giai đoạn + floor(t)) mod m`.
5. Hết hàng đợi mà chưa tới đích thì trả `-1`.

### Độ phức tạp

- **Thời gian:** cỡ O(m · 3^n · log) trong trường hợp xấu nhất do duyệt tập con; với n = 12 chỉ vài triệu cạnh.
- **Bộ nhớ:** O(2^n · m) trạng thái.

### Sau bài này bạn nên biết

- Khi đề có n rất nhỏ (≤ 12–15), bitmask cho tập người/đồ vật gần như chắc chắn là chìa khóa.
- "Tối ưu tổng thời gian qua nhiều bước, có thể quay lại trạng thái cũ" là tín hiệu của đường đi ngắn nhất, không phải quy hoạch động thường.
- Tách một bước phức tạp thành hai nửa (đi, về) làm đồ thị gọn và dễ viết.
- Hãy đọc kỹ chỗ làm tròn (`floor`) và modulo: chúng chỉ ảnh hưởng giai đoạn, không làm tròn thời gian.

### Bài nâng cao gợi ý

- [847. Shortest Path Visiting All Nodes](#p0847): BFS trên trạng thái (bitmask, nút hiện tại).
- [864. Shortest Path to Get All Keys](#p0864): trạng thái gồm vị trí và tập chìa khóa đã có.
- [787. Cheapest Flights Within K Stops](#p0787): đường ngắn nhất với thêm một chiều trạng thái (số điểm dừng).

### Bài liên quan (cùng tag)

- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](#p1368) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [1514. Path with Maximum Probability](#p1514) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2290. Minimum Obstacle Removal to Reach Corner](#p2290) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2577. Minimum Time to Visit a Cell In a Grid](#p2577) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2662. Minimum Cost of a Path With Special Roads](#p2662) (Array, Graph Theory, Heap (Priority Queue), Shortest Path)
- [2959. Number of Possible Sets of Closing Branches](#p2959) (Bit Manipulation, Graph Theory, Heap (Priority Queue), Shortest Path)

---

## <a id="p3600"></a>3600. Maximize Spanning Tree Stability with Upgrades

**Độ khó:** Khó · **Tag:** Binary Search, Greedy, Union-Find, Graph Theory, Minimum Spanning Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/) · [Lời giải 4 ngôn ngữ](../../hard/3600-maximize-spanning-tree-stability-with-upgrades/)

### Bài toán hỏi gì

Cho đồ thị có cạnh bắt buộc và cạnh tùy chọn, mỗi cạnh có độ bền. Cần dựng một cây khung chứa mọi cạnh bắt buộc; được nâng cấp tối đa `k` cạnh tùy chọn trong cây (độ bền nhân đôi). Độ ổn định của cây là độ bền nhỏ nhất của các cạnh trong cây. Tìm độ ổn định lớn nhất, hoặc `-1` nếu không dựng được cây khung hợp lệ.

### Cách nghĩ

- **"Tối đa hóa giá trị nhỏ nhất"** gợi ý ngay **tìm kiếm nhị phân trên đáp án**: nếu đạt được độ ổn định `x` thì cũng đạt mọi giá trị nhỏ hơn. Ta chỉ cần trả lời câu hỏi có/không: "có cây khung mà mọi cạnh đạt độ bền ≥ x không?".
- **Kiểm tra với `x` cố định:**
  - cạnh bắt buộc không được nâng cấp, nên phải có độ bền ≥ x; nếu chúng tạo chu trình thì không bao giờ có cây (kiểm tra một lần, trả `-1`);
  - cạnh tùy chọn có độ bền ≥ x là **miễn phí**: cứ dùng;
  - cạnh tùy chọn có `s < x ≤ 2s` dùng được nhưng tốn một lần nâng cấp.
- **Tham lam bằng hợp nhất (union-find):** nối các cạnh bắt buộc, rồi mọi cạnh miễn phí, rồi mới đến cạnh cần nâng cấp, mỗi cạnh nối hai thành phần khác nhau tính một lần nâng cấp. Dùng cạnh miễn phí trước là tối ưu: số nâng cấp cần đúng bằng số thành phần còn lại sau cạnh miễn phí trừ một, và bất kỳ rừng khung nào của các cạnh nâng cấp cũng đạt con số đó.
- `x` khả thi khi đồ thị liên thông và số nâng cấp ≤ k.

### Kiến thức cần có trước

- Union-find (DSU) với nén đường: [1584. Min Cost to Connect All Points](#p1584).
- Tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu.
- Thuật toán Kruskal và tính chất "cạnh nào nối hai thành phần thì có thể vào cây".

### Ý tưởng và sơ đồ

Ví dụ ba đỉnh, cạnh tùy chọn `0–1 (4)`, `1–2 (3)`, `0–2 (1)`, `k = 2`. Kiểm tra `x = 6`:

```mermaid
flowchart LR
    A["Miễn phí (s ≥ 6): không có"] --> B["Nâng cấp (s < 6 ≤ 2s):<br/>0–1 (4→8), 1–2 (3→6)"]
    B --> C["Nối được 3 đỉnh<br/>dùng 2 nâng cấp ≤ k"]
    C --> R(["x = 6 khả thi"])
```

Với `x = 7`, cạnh `1–2` nhân đôi chỉ được 6 < 7, không nối đủ, nên đáp án là 6.

Hàm kiểm tra:

```mermaid
flowchart TD
    S["Ứng viên x"] --> M{"Mọi cạnh bắt buộc có s ≥ x ?"}
    M -- "Không" --> F(["Không khả thi"])
    M -- "Có" --> U["DSU: nối cạnh bắt buộc"]
    U --> V["Nối cạnh tùy chọn có s ≥ x (miễn phí)"]
    V --> W["Nối cạnh tùy chọn có s < x ≤ 2s<br/>đếm số lần nối thành công"]
    W --> C{"Liên thông và số nâng cấp ≤ k ?"}
    C -- "Có" --> T(["Khả thi"])
    C -- "Không" --> F
```

### Các bước giải

1. Hợp nhất các cạnh bắt buộc; gặp chu trình thì trả `-1`. Ghi lại độ bền nhỏ nhất của chúng.
2. Nếu `x = 1` không khả thi (đồ thị không thể liên thông) thì trả `-1`.
3. Tìm kiếm nhị phân `x` trong `[1, 2·max s]`, giữ giá trị lớn nhất khả thi.

### Độ phức tạp

- **Thời gian:** O(E · α(n) · log S), với S là độ bền lớn nhất.
- **Bộ nhớ:** O(n) cho DSU.

### Sau bài này bạn nên biết

- "Max của min" hay "min của max" trên cấu trúc đồ thị: thử tìm kiếm nhị phân trên đáp án trước.
- Trong kiểm tra liên thông bằng DSU, dùng tài nguyên miễn phí trước rồi mới tới tài nguyên có giá.
- Cạnh bắt buộc tạo chu trình là trường hợp vô nghiệm dễ bỏ sót.

### Bài nâng cao gợi ý

- [1579. Remove Max Number of Edges to Keep Graph Fully Traversable](#p1579): DSU với các loại cạnh có ưu tiên khác nhau.
- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489): ép buộc hoặc cấm cạnh trong cây khung.
- [1631. Path With Minimum Effort](#p1631): tìm kiếm nhị phân trên đáp án kết hợp kiểm tra liên thông.

### Bài liên quan (cùng tag)

- [765. Couples Holding Hands](11-tham-lam.md#p0765) (Graph Theory, Greedy, Union-Find)
- [1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](#p1489) (Graph Theory, Minimum Spanning Tree, Union-Find)
- [1584. Min Cost to Connect All Points](#p1584) (Graph Theory, Minimum Spanning Tree, Union-Find)
- [3532. Path Existence Queries in a Graph I](08-tim-kiem-nhi-phan.md#p3532) (Binary Search, Graph Theory, Union-Find)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Binary Search, Graph Theory, Greedy)
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352) (Binary Search, Union-Find)
