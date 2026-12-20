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
