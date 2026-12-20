from typing import Optional

from structures import ListNode


class Solution:
    def pairSum(self, head: Optional[ListNode]) -> int:
        # Find the start of the second half with slow/fast pointers.
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        # Reverse the second half.
        prev = None
        while slow:
            nxt = slow.next
            slow.next = prev
            prev = slow
            slow = nxt
        # Walk the first half and the reversed second half together.
        best = 0
        a, b = head, prev
        while b:
            best = max(best, a.val + b.val)
            a = a.next
            b = b.next
        return best
