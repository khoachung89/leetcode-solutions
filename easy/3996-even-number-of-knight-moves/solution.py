from typing import List


class Solution:
    def canReach(self, start: List[int], target: List[int]) -> bool:
        # Every knight move changes the colour of the square (x + y flips parity), and the
        # knight can reach every square of an 8 x 8 board. So an even route exists exactly
        # when both squares have the same colour.
        return (start[0] + start[1]) % 2 == (target[0] + target[1]) % 2
