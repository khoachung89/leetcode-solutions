import random
from typing import Optional

from structures import ListNode


class Solution:
    def __init__(self, head: Optional[ListNode]):
        self.head = head  # keep only the head: O(1) extra memory

    def getRandom(self) -> int:
        # Reservoir sampling with a reservoir of one: the k-th node replaces the choice with
        # probability 1/k, which leaves every node chosen with probability 1/n in the end.
        chosen, k = 0, 0
        node = self.head
        while node:
            k += 1
            if random.randrange(k) == 0:
                chosen = node.val
            node = node.next
        return chosen
