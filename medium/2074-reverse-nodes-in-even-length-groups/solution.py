from typing import Optional

from structures import ListNode


class Solution:
    def reverseEvenLengthGroups(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = head  # the first group (one node) is never reversed
        size = 2
        while prev and prev.next:
            # count the nodes of this group (the last group may be short)
            count, node = 0, prev.next
            while node and count < size:
                count += 1
                node = node.next
            first = prev.next
            if count % 2 == 0:
                # reverse `count` nodes, hooking the last one to the node after the group
                p, c = node, first
                for _ in range(count):
                    c.next, p, c = p, c, c.next
                prev.next = p
                prev = first  # the old first node is now the group's tail
            else:
                for _ in range(count):
                    prev = prev.next
            size += 1
        return head
