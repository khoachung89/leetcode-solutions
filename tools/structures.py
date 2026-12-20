"""Shared LeetCode data structures for the Python solutions and the test runner."""
from typing import List, Optional


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class TreeLinkNode:
    """Binary tree node with a next pointer (LeetCode calls it Node in 116/117)."""

    def __init__(self, val=0, left=None, right=None, next=None):
        self.val = val
        self.left = left
        self.right = right
        self.next = next


class RandomListNode:
    """List node with a random pointer (LeetCode calls it Node in 138)."""

    def __init__(self, x=0, next=None, random=None):
        self.val = int(x)
        self.next = next
        self.random = random


class GraphNode:
    """Undirected graph node (LeetCode calls it Node in 133)."""

    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


class QuadNode:
    """Quad-tree node (LeetCode calls it Node in 427 and 558). val and isLeaf are booleans."""

    def __init__(self, val=False, isLeaf=False, topLeft=None, topRight=None, bottomLeft=None, bottomRight=None):
        self.val = val
        self.isLeaf = isLeaf
        self.topLeft = topLeft
        self.topRight = topRight
        self.bottomLeft = bottomLeft
        self.bottomRight = bottomRight


class NaryNode:
    """N-ary tree node (LeetCode calls it Node in 429, 559, 589, 590)."""

    def __init__(self, val=None, children=None):
        self.val = val
        self.children = children if children is not None else []


class MultilevelNode:
    """Doubly linked list node with a child list (LeetCode calls it Node in 430)."""

    def __init__(self, val=0, prev=None, next=None, child=None):
        self.val = val
        self.prev = prev
        self.next = next
        self.child = child


class Employee:
    """LeetCode 690's Employee: id, importance and the ids of the direct subordinates."""

    def __init__(self, id: int = 0, importance: int = 0, subordinates=None):
        self.id = id
        self.importance = importance
        self.subordinates = subordinates if subordinates is not None else []


class Iterator:
    """LeetCode 284's iterator interface: next() and hasNext() over a list of integers."""

    def __init__(self, nums):
        self._nums = list(nums)
        self._i = 0

    def hasNext(self) -> bool:
        return self._i < len(self._nums)

    def next(self) -> int:
        v = self._nums[self._i]
        self._i += 1
        return v


class NestedInteger:
    """LeetCode's NestedInteger (341, 385): holds either one integer or a list of NestedIntegers.
    NestedInteger() is an empty list, NestedInteger(value) a single integer."""

    def __init__(self, value=None):
        self._int = value
        self._list = [] if value is None else None

    def isInteger(self) -> bool:
        return self._list is None

    def getInteger(self):
        """The integer it holds, or None if it holds a list."""
        return self._int if self._list is None else None

    def setInteger(self, value: int) -> None:
        self._int, self._list = value, None

    def add(self, elem: "NestedInteger") -> None:
        """Append elem; an integer holder becomes a list first (as on LeetCode)."""
        if self._list is None:
            self._int, self._list = None, []
        self._list.append(elem)

    def getList(self):
        """The list it holds, or None if it holds an integer."""
        return self._list


def build_list(values: List[int]) -> Optional[ListNode]:
    dummy = ListNode()
    cur = dummy
    for v in values:
        cur.next = ListNode(v)
        cur = cur.next
    return dummy.next


def list_to_array(head: Optional[ListNode]) -> List[int]:
    out = []
    steps = 0
    while head is not None:
        out.append(head.val)
        head = head.next
        steps += 1
        if steps > 1_000_000:
            raise RuntimeError("linked list too long (cycle?)")
    return out


def build_tree(values: List[Optional[int]], cls=TreeNode):
    """Build a tree from LeetCode's level-order array form, e.g. [1, null, 2].

    cls is the node class (TreeNode, or TreeLinkNode for 116/117)."""
    if not values or values[0] is None:
        return None
    root = cls(values[0])
    queue = [root]
    i = 1
    head = 0
    while head < len(queue) and i < len(values):
        node = queue[head]
        head += 1
        if i < len(values) and values[i] is not None:
            node.left = cls(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = cls(values[i])
            queue.append(node.right)
        i += 1
    return root


def tree_to_array(root: Optional[TreeNode]) -> List[Optional[int]]:
    out: List[Optional[int]] = []
    queue = [root]
    head = 0
    while head < len(queue):
        node = queue[head]
        head += 1
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


LIMIT = 1_000_000


def link_tree_to_array(root) -> list:
    """LeetCode's output form for 116/117: each level read through next pointers, then "#"."""
    out: list = []
    level = root
    steps = 0
    while level is not None:
        nxt = None
        cur = level
        while cur is not None:
            out.append(cur.val)
            if nxt is None:
                nxt = cur.left if cur.left is not None else cur.right
            cur = cur.next
            steps += 1
            if steps > LIMIT:
                raise RuntimeError("next pointers too long (cycle?)")
        out.append("#")
        level = nxt
    return out


def build_random_list(pairs) -> Optional[RandomListNode]:
    """[[val, randomIndex or None], ...] -> head of a list with random pointers."""
    nodes = [RandomListNode(v) for v, _ in pairs]
    for i, (_, r) in enumerate(pairs):
        if i + 1 < len(nodes):
            nodes[i].next = nodes[i + 1]
        nodes[i].random = nodes[r] if r is not None else None
    return nodes[0] if nodes else None


def random_list_nodes(head) -> list:
    nodes = []
    while head is not None:
        nodes.append(head)
        head = head.next
        if len(nodes) > LIMIT:
            raise RuntimeError("linked list too long (cycle?)")
    return nodes


def random_list_to_array(head) -> list:
    nodes = random_list_nodes(head)
    index = {id(n): i for i, n in enumerate(nodes)}
    out = []
    for n in nodes:
        if n.random is None:
            out.append([n.val, None])
        elif id(n.random) in index:
            out.append([n.val, index[id(n.random)]])
        else:
            raise RuntimeError("random pointer leaves the returned list")
    return out


def build_graph(adj) -> Optional[GraphNode]:
    """Adjacency list (node i+1 has neighbours adj[i]) -> node 1, or None for []."""
    nodes = [GraphNode(i + 1) for i in range(len(adj))]
    for i, ns in enumerate(adj):
        nodes[i].neighbors = [nodes[v - 1] for v in ns]
    return nodes[0] if nodes else None


def graph_nodes(node) -> list:
    """Every node reachable from node, in BFS order."""
    if node is None:
        return []
    seen = {id(node)}
    order = [node]
    head = 0
    while head < len(order):
        cur = order[head]
        head += 1
        for nb in cur.neighbors:
            if id(nb) not in seen:
                seen.add(id(nb))
                order.append(nb)
        if len(order) > LIMIT:
            raise RuntimeError("graph too large")
    return order


def graph_to_array(node) -> list:
    nodes = graph_nodes(node)
    by_val = {}
    for n in nodes:
        if n.val in by_val:
            raise RuntimeError(f"two graph nodes have value {n.val}")
        by_val[n.val] = n
    if sorted(by_val) != list(range(1, len(nodes) + 1)):
        raise RuntimeError("graph values are not 1..n")
    return [[nb.val for nb in by_val[v].neighbors] for v in range(1, len(nodes) + 1)]


def build_cycle_list(spec):
    """[values, pos] -> (head, nodes): tail.next = nodes[pos] when pos >= 0."""
    values, pos = spec
    nodes = [ListNode(v) for v in values]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if nodes and pos is not None and pos >= 0:
        nodes[-1].next = nodes[pos]
    return (nodes[0] if nodes else None), nodes


def cycle_list_to_array(nodes) -> list:
    """Read a CycleList argument back as [values, pos] from the nodes built for it."""
    if not nodes:
        return [[], -1]
    tail_next = nodes[-1].next
    pos = next((i for i, n in enumerate(nodes) if n is tail_next), -1)
    return [[n.val for n in nodes], pos]


def build_intersect_lists(spec):
    """LeetCode 160's input [intersectVal, listA, listB, skipA, skipB] -> (headA, headB, shared).

    listA keeps all its nodes. listB gets its own first skipB nodes, then links to listA's node at
    index skipA, so both lists share that tail by identity. With skipA == len(listA) the lists do not
    meet, shared is None and intersectVal must be 0."""
    intersect_val, list_a, list_b, skip_a, skip_b = spec
    nodes_a = [ListNode(v) for v in list_a]
    for i in range(len(nodes_a) - 1):
        nodes_a[i].next = nodes_a[i + 1]
    shared = nodes_a[skip_a] if 0 <= skip_a < len(nodes_a) else None
    if shared is None:
        if intersect_val != 0 or skip_b != len(list_b):
            raise ValueError("IntersectLists: no shared tail needs intersectVal 0 and skipB == len(listB)")
    elif list_a[skip_a:] != list_b[skip_b:] or list_a[skip_a] != intersect_val:
        raise ValueError("IntersectLists: listA[skipA:] and listB[skipB:] must be the same values, "
                         "starting with intersectVal")
    own_b = [ListNode(v) for v in list_b[:skip_b]]
    for i in range(len(own_b) - 1):
        own_b[i].next = own_b[i + 1]
    if own_b:
        own_b[-1].next = shared
        head_b = own_b[0]
    else:
        head_b = shared
    return (nodes_a[0] if nodes_a else None), head_b, shared


def tree_nodes(root) -> list:
    """Every node of a tree, in level order."""
    order = [root] if root is not None else []
    head = 0
    while head < len(order):
        node = order[head]
        head += 1
        for child in (node.left, node.right):
            if child is not None:
                order.append(child)
        if len(order) > LIMIT:
            raise RuntimeError("tree too large (cycle?)")
    return order


def find_tree_node(root, value):
    """TreeNodeRef: the first node (level order) of the tree whose value is value; None stays None."""
    if value is None:
        return None
    for node in tree_nodes(root):
        if node.val == value:
            return node
    raise ValueError(f"TreeNodeRef: no node with value {value} in the tree argument")


def build_cloned_tree(spec):
    """LeetCode 1379's input [tree, target] -> (original, cloned, target_node, clone_target, k).

    original and cloned are two separate trees built from the same level-order array; target_node is
    the first node (level order) of original whose value is target, at level-order position k, and
    clone_target is cloned's node at that same position."""
    if not (isinstance(spec, list) and len(spec) == 2 and isinstance(spec[0], list)):
        raise ValueError("ClonedTree: input must be [tree, target]")
    values, target = spec
    if target is None:
        raise ValueError("ClonedTree: target must be the value of a node of the tree")
    original, cloned = build_tree(values), build_tree(values)
    for k, node in enumerate(tree_nodes(original)):
        if node.val == target:
            return original, cloned, node, tree_nodes(cloned)[k], k
    raise ValueError(f"ClonedTree: no node with value {target} in the tree")


def build_list_and_node(spec):
    """LeetCode 237's input [values, nodeValue] -> (head, node): node is the first node holding nodeValue."""
    values, node_value = spec
    head = build_list(values)
    cur = head
    while cur is not None and cur.val != node_value:
        cur = cur.next
    if cur is None:
        raise ValueError(f"ListAndNode: no node with value {node_value} in the list")
    return head, cur


def check_bad_version(spec):
    """LeetCode 278's input [n, bad] -> (n, bad), with 1 <= bad <= n."""
    n, bad = spec
    if not 1 <= bad <= n:
        raise ValueError("BadVersion: bad must be in 1..n")
    return n, bad


def bad_version_call_limit(n) -> int:
    """Most isBadVersion calls a binary search may make for n versions (generous: twice the bits, plus 2)."""
    return 2 * int(n).bit_length() + 2


def interactive_call_limit(n) -> int:
    """Most API calls a binary search over 1..n may make in an interactive problem (278, 374):
    generous, twice the bits of n plus 2."""
    return 2 * int(n).bit_length() + 2


def check_guess_game(spec):
    """LeetCode 374's input [n, pick] -> (n, pick), with 1 <= pick <= n."""
    n, pick = spec
    if not 1 <= pick <= n:
        raise ValueError("GuessGame: pick must be in 1..n")
    return n, pick


def build_nested(value):
    """Plain JSON (an int, or a list nesting ints and lists) -> NestedInteger."""
    if isinstance(value, list):
        ni = NestedInteger()
        for v in value:
            ni.add(build_nested(v))
        return ni
    return NestedInteger(value)


def nested_to_json(ni, depth=0):
    """NestedInteger (or anything with isInteger/getInteger/getList) -> plain JSON."""
    if ni is None:
        return None
    if depth > 10000:
        raise RuntimeError("NestedInteger nested too deep (cycle?)")
    if ni.isInteger():
        return ni.getInteger()
    return [nested_to_json(x, depth + 1) for x in (ni.getList() or [])]


def build_quad(values):
    """LeetCode's quad-tree form -> root: level order of [isLeaf, val] pairs (1/0), null for no node.
    Every node, leaf or not, is followed in the queue by its four children (topLeft, topRight,
    bottomLeft, bottomRight), so a leaf takes four nulls."""
    if not values or values[0] is None:
        return None

    def make(pair):
        return QuadNode(bool(pair[1]), bool(pair[0]))
    root = make(values[0])
    queue = [root]
    head, i = 0, 1
    while head < len(queue) and i < len(values):
        node = queue[head]
        head += 1
        kids = []
        for _ in range(4):
            v = values[i] if i < len(values) else None
            i += 1
            kid = make(v) if v is not None else None
            kids.append(kid)
            if kid is not None:
                queue.append(kid)
        node.topLeft, node.topRight, node.bottomLeft, node.bottomRight = kids
    return root


def quad_to_array(root) -> list:
    """Quad tree -> LeetCode's form [[isLeaf, val], ...] in level order, null for a missing child,
    trailing nulls removed. The val of an internal node may be anything on LeetCode, so it always
    reads back as 1 (internal nodes are [0, 1], as in LeetCode's samples)."""
    out: list = []
    queue = [root]
    head = 0
    while head < len(queue):
        node = queue[head]
        head += 1
        if node is None:
            out.append(None)
            continue
        leaf = bool(node.isLeaf)
        out.append([1, 1 if node.val else 0] if leaf else [0, 1])
        queue.extend([node.topLeft, node.topRight, node.bottomLeft, node.bottomRight])
        if len(queue) > LIMIT:
            raise RuntimeError("quad tree too large (cycle?)")
    while out and out[-1] is None:
        out.pop()
    return out


def build_nary(values):
    """LeetCode's N-ary tree form -> root: the root value, null, then each node's children (level
    order) followed by a null, e.g. [1, null, 3, 2, 4, null, 5, 6]."""
    if not values or values[0] is None:
        return None
    root = NaryNode(values[0])
    queue = [root]
    head, i = 0, 2  # skip the root and the null after it
    while i < len(values):
        if head >= len(queue):
            raise ValueError("NaryNode: more child groups than nodes")
        node = queue[head]
        head += 1
        while i < len(values) and values[i] is not None:
            child = NaryNode(values[i])
            node.children.append(child)
            queue.append(child)
            i += 1
        i += 1  # the null that ends this node's group
    return root


def nary_to_array(root) -> list:
    """N-ary tree -> LeetCode's form (see build_nary), trailing nulls removed; null -> []."""
    if root is None:
        return []
    out: list = [root.val, None]
    queue = [root]
    head = 0
    while head < len(queue):
        node = queue[head]
        head += 1
        for child in node.children or []:
            out.append(child.val)
            queue.append(child)
        out.append(None)
        if len(queue) > LIMIT:
            raise RuntimeError("N-ary tree too large (cycle?)")
    while out and out[-1] is None:
        out.pop()
    return out


def build_employees(rows) -> list:
    """LeetCode 690's form [[id, importance, [subordinate ids]], ...] -> list of Employee."""
    out = []
    for row in rows:
        if not (isinstance(row, list) and len(row) == 3 and isinstance(row[2], list)):
            raise ValueError("Employee[]: each item must be [id, importance, [subordinate ids]]")
        out.append(Employee(row[0], row[1], list(row[2])))
    return out


def employee_to_array(e) -> list:
    """Employee -> [id, importance, [subordinate ids]]."""
    return [e.id, e.importance, list(e.subordinates or [])]


def build_multilevel(values):
    """LeetCode 430's form -> head. The first level's values end with a null; each later level starts
    with k nulls (its parent is node k of the level read just before), then its values and a null,
    e.g. [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]. prev links each level's nodes; the
    first node of every level has prev null."""
    def read_level(i):
        nodes = []
        while i < len(values) and values[i] is not None:
            node = MultilevelNode(values[i])
            if nodes:
                nodes[-1].next = node
                node.prev = nodes[-1]
            nodes.append(node)
            i += 1
        return nodes, i + 1  # skip the null that ends the level

    level, i = read_level(0)
    head = level[0] if level else None
    while i < len(values):
        k = 0
        while i < len(values) and values[i] is None:
            k += 1
            i += 1
        if i >= len(values):
            break
        if k >= len(level):
            raise ValueError(f"MultilevelNode: a child level hangs off node {k} of a level of {len(level)} nodes")
        child, i = read_level(i)
        level[k].child = child[0]
        level = child
    return head


def multilevel_to_array(head) -> list:
    """A flat multilevel list (LeetCode 430's result) -> its values through next. Every node's prev must
    be the node before it (null for the head) and every child must be null."""
    out = []
    prev = None
    node = head
    while node is not None:
        if node.prev is not prev:
            raise RuntimeError(f"prev pointer of node {len(out)} (value {node.val}) is not the node before it")
        if node.child is not None:
            raise RuntimeError(f"child pointer of node {len(out)} (value {node.val}) is not null")
        out.append(node.val)
        prev, node = node, node.next
        if len(out) > LIMIT:
            raise RuntimeError("linked list too long (cycle?)")
    return out


def rand7_call_limit(n) -> int:
    """Most rand7 calls n rand10 calls may make (LeetCode 470): generous, 100 per call plus 100
    (rejection sampling needs about 2.45 on average)."""
    return 100 * int(n) + 100


MASTER_FOUND = "You guessed the secret word correctly."
MASTER_NOT_FOUND = "Either you took too many guesses, or you did not find the secret word."


class Master:
    """LeetCode 843's Master: guess(word) returns how many positions of word hold the same letter as the
    secret, or -1 for a word that is not in the list (that call still counts). The harness builds it
    from the input [words, secret, allowedGuesses]; a call past allowedGuesses raises at once."""

    def __init__(self, words, secret, allowed_guesses):
        if not isinstance(words, list) or not all(isinstance(w, str) for w in words):
            raise ValueError("Master: words must be a list of strings")
        if len(set(words)) != len(words):
            raise ValueError("Master: words must be distinct")
        if secret not in words:
            raise ValueError("Master: secret must be one of the words")
        if any(len(w) != len(secret) for w in words):
            raise ValueError("Master: every word must have the secret's length")
        if not isinstance(allowed_guesses, int) or allowed_guesses < 1:
            raise ValueError("Master: allowedGuesses must be a positive integer")
        self._words = set(words)
        self._secret = secret
        self.allowed = allowed_guesses
        self.calls = 0
        self.found = False

    def guess(self, word: str) -> int:
        self.calls += 1
        if self.calls > self.allowed:  # stop at once instead of letting a long search run
            raise RuntimeError(f"master.guess called more than {self.allowed} times (allowedGuesses)")
        if word not in self._words:
            return -1
        if word == self._secret:
            self.found = True
        return sum(a == b for a, b in zip(word, self._secret))

    def verdict(self) -> str:
        """LeetCode's judge message: found when the secret was guessed within allowedGuesses."""
        return MASTER_FOUND if self.found else MASTER_NOT_FOUND


MOUNTAIN_GET_LIMIT = 100


class MountainArray:
    """LeetCode 1095's MountainArray: get(index) returns the element at index, length() the number of
    elements. The harness builds it from the input [target, arr]; arr must be a mountain (at least 3
    integers, strictly rising to a peak that is not at either end, then strictly falling). get calls
    are counted, and the call past the limit (LeetCode's 100) raises at once, so a linear scan fails
    fast; an index outside the array raises too. length() is free."""

    def __init__(self, arr, limit=MOUNTAIN_GET_LIMIT):
        check_mountain(arr)
        self._arr = list(arr)
        self.limit = limit
        self.calls = 0

    def get(self, index: int) -> int:
        self.calls += 1
        if self.calls > self.limit:  # stop at once instead of letting a linear scan run
            raise RuntimeError(f"MountainArray.get called more than {self.limit} times")
        if not isinstance(index, int) or isinstance(index, bool) or not 0 <= index < len(self._arr):
            raise IndexError(f"MountainArray.get({index!r}): index outside 0..{len(self._arr) - 1}")
        return self._arr[index]

    def length(self) -> int:
        return len(self._arr)


def check_mountain(arr):
    """Raise ValueError unless arr is a mountain array (LeetCode 852 / 1095)."""
    if not isinstance(arr, list) or len(arr) < 3 or not all(
            isinstance(x, int) and not isinstance(x, bool) for x in arr):
        raise ValueError("MountainArray: arr must be a list of at least 3 integers")
    i = 0
    while i + 1 < len(arr) and arr[i] < arr[i + 1]:
        i += 1
    peak = i
    while i + 1 < len(arr) and arr[i] > arr[i + 1]:
        i += 1
    if peak == 0 or peak == len(arr) - 1 or i != len(arr) - 1:
        raise ValueError("MountainArray: arr must rise strictly to a peak inside it, then fall strictly")


# LeetCode 1237's hidden functions by function_id: each one strictly increases in x and in y.
CUSTOM_FUNCTIONS = {
    1: lambda x, y: x + y,
    2: lambda x, y: x * y,
    3: lambda x, y: x * x + y,
    4: lambda x, y: x + y * y,
    5: lambda x, y: x * x + y * y,
    6: lambda x, y: (x + y) * (x + y),
    7: lambda x, y: x ** 3 + y ** 3,
    8: lambda x, y: x * x * y,
    9: lambda x, y: x * y * y,
}
CUSTOM_FUNCTION_MAX = 1000  # LeetCode: the answers have 1 <= x, y <= 1000


def check_custom_function(value):
    """[function_id, z] of LeetCode 1237: function_id in 1..9 and z a positive integer, else ValueError."""
    if not (isinstance(value, list) and len(value) == 2
            and all(isinstance(v, int) and not isinstance(v, bool) for v in value)):
        raise ValueError("CustomFunction: input must be [function_id, z]")
    fid, z = value
    if fid not in CUSTOM_FUNCTIONS:
        raise ValueError("CustomFunction: function_id must be in 1..9")
    if z < 1:
        raise ValueError("CustomFunction: z must be a positive integer")
    return fid, z


class CustomFunction:
    """LeetCode 1237's CustomFunction: f(x, y) evaluates the hidden function picked by function_id
    (1: x + y, 2: x * y, 3: x^2 + y, 4: x + y^2, 5: x^2 + y^2, 6: (x + y)^2, 7: x^3 + y^3, 8: x^2 * y,
    9: x * y^2). x and y must be integers in 1..1000 (LeetCode's range), else f raises."""

    def __init__(self, function_id):
        self._f = CUSTOM_FUNCTIONS[function_id]
        self.calls = 0

    def f(self, x: int, y: int) -> int:
        self.calls += 1
        for name, v in (("x", x), ("y", y)):
            if not isinstance(v, int) or isinstance(v, bool) or not 1 <= v <= CUSTOM_FUNCTION_MAX:
                raise ValueError(f"CustomFunction.f: {name} = {v!r} is outside 1..{CUSTOM_FUNCTION_MAX}")
        return self._f(x, y)
