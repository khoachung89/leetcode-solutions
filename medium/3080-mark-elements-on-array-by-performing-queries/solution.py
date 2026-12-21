from typing import List


class Solution:
    def unmarkedSumArray(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # indexes from smallest value to largest, ties by smaller index
        order = sorted(range(n), key=lambda i: (nums[i], i))
        marked = [False] * n
        unmarked = sum(nums)
        ptr = 0
        answer = []
        for index, k in queries:
            if not marked[index]:
                marked[index] = True
                unmarked -= nums[index]
            while k > 0 and ptr < n:
                i = order[ptr]
                ptr += 1
                if not marked[i]:  # skip ones a query marked directly
                    marked[i] = True
                    unmarked -= nums[i]
                    k -= 1
            answer.append(unmarked)
        return answer
