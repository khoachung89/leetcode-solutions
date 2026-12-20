from typing import List


class Solution:
    def circularArrayLoop(self, nums: List[int]) -> bool:
        n = len(nums)

        def nxt(i: int) -> int:
            return (i + nums[i]) % n  # Python's % is never negative for n > 0

        def ok(i: int, forward: bool) -> bool:
            # Same direction as the start and not a zeroed (dead) slot.
            return nums[i] != 0 and (nums[i] > 0) == forward

        for start in range(n):
            if nums[start] == 0:
                continue  # already proven not to reach a valid cycle
            forward = nums[start] > 0
            slow, fast = start, nxt(start)
            # Floyd: advance while the next steps keep the same direction.
            while ok(fast, forward) and ok(nxt(fast), forward):
                if slow == fast:
                    if slow == nxt(slow):
                        break  # a self-loop has length 1: not valid
                    return True
                slow = nxt(slow)
                fast = nxt(nxt(fast))
            # No valid cycle through this path: zero out the same-direction run starting here.
            i = start
            while ok(i, forward):
                j = nxt(i)
                nums[i] = 0
                i = j
        return False
