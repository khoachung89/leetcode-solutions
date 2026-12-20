from typing import Optional

from structures import ListNode


class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        # the most significant digit comes first, so read digits onto stacks
        s1, s2 = [], []
        while l1:
            s1.append(l1.val)
            l1 = l1.next
        while l2:
            s2.append(l2.val)
            l2 = l2.next
        head = None
        carry = 0
        while s1 or s2 or carry:
            total = carry + (s1.pop() if s1 else 0) + (s2.pop() if s2 else 0)
            carry, digit = divmod(total, 10)
            head = ListNode(digit, head)  # build the result from its last digit, prepending
        return head
