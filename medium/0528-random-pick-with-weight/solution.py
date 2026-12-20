import bisect
import random
from typing import List


class Solution:
    def __init__(self, w: List[int]):
        # prefix[i] = w[0] + ... + w[i]: index i owns the tickets prefix[i-1] .. prefix[i]-1.
        self.prefix = []
        total = 0
        for weight in w:
            total += weight
            self.prefix.append(total)

    def pickIndex(self) -> int:
        ticket = random.randrange(self.prefix[-1])  # uniform in 0 .. total-1
        return bisect.bisect_right(self.prefix, ticket)  # first index whose running sum passes the ticket
