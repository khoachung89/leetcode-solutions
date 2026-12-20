from typing import List


class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        # Treat i -> nums[i] as a linked list starting at index 0. The duplicate value
        # is the node with two incoming edges, i.e. the entrance of the cycle.
        slow = fast = nums[0]
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
        slow = nums[0]
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow
