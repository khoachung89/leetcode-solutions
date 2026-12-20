from typing import Optional

from structures import RandomListNode


class Solution:
    def copyRandomList(self, head: Optional[RandomListNode]) -> Optional[RandomListNode]:
        if head is None:
            return None
        # 1. Weave: put each copy right after its original (A -> A' -> B -> B' ...).
        node = head
        while node:
            node.next = RandomListNode(node.val, node.next)
            node = node.next.next
        # 2. The copy of X.random is X.random.next.
        node = head
        while node:
            if node.random:
                node.next.random = node.random.next
            node = node.next.next
        # 3. Unweave: restore the original list and link the copies together.
        new_head = head.next
        node = head
        while node:
            copy = node.next
            node.next = copy.next
            copy.next = copy.next.next if copy.next else None
            node = node.next
        return new_head
