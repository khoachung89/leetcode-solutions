from typing import Optional

from structures import ListNode


class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        # 1. Find the middle: slow moves 1 step, fast moves 2.
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        # 2. Reverse the second half (starting at slow).
        prev, cur = None, slow
        while cur:
            cur.next, prev, cur = prev, cur, cur.next
        # 3. Compare the first half with the reversed second half.
        left, right = head, prev
        ok = True
        while right:
            if left.val != right.val:
                ok = False
                break
            left, right = left.next, right.next
        # 4. Restore the list so the caller's input is unchanged.
        cur, back = prev, None
        while cur:
            cur.next, back, cur = back, cur, cur.next
        return ok
