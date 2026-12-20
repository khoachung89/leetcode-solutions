from typing import List


class Solution:
    def oddEvenJumps(self, arr: List[int]) -> int:
        n = len(arr)

        def next_targets(order: List[int]) -> List[int]:
            # Visit indices in the order of their jump preference; a stack of indices still
            # waiting for a target. An index j later in the order and to the right of the
            # stacked index i is i's target (the first such j is the best value, smallest index).
            target = [-1] * n
            stack: List[int] = []
            for j in order:
                while stack and stack[-1] < j:
                    target[stack.pop()] = j
                stack.append(j)
            return target

        higher = next_targets(sorted(range(n), key=lambda i: (arr[i], i)))
        lower = next_targets(sorted(range(n), key=lambda i: (-arr[i], i)))

        odd = [False] * n  # can reach the end when the next jump is odd-numbered
        even = [False] * n  # ... when the next jump is even-numbered
        odd[n - 1] = even[n - 1] = True
        for i in range(n - 2, -1, -1):
            if higher[i] != -1:
                odd[i] = even[higher[i]]
            if lower[i] != -1:
                even[i] = odd[lower[i]]
        return sum(odd)
