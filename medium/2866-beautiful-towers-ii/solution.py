from typing import List


class Solution:
    def maximumSumOfHeights(self, maxHeights: List[int]) -> int:
        h = maxHeights
        n = len(h)

        # left[i]: best sum of h-capped heights on 0..i, non-decreasing, with tower i at h[i].
        left = [0] * n
        stack = []  # indices with strictly increasing heights
        for i in range(n):
            while stack and h[stack[-1]] >= h[i]:
                stack.pop()
            j = stack[-1] if stack else -1
            # Towers j+1..i are all capped at h[i]; before that, reuse left[j].
            left[i] = (left[j] if j >= 0 else 0) + h[i] * (i - j)
            stack.append(i)

        # right[i]: same idea from the right end.
        right = [0] * n
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and h[stack[-1]] >= h[i]:
                stack.pop()
            j = stack[-1] if stack else n
            right[i] = (right[j] if j < n else 0) + h[i] * (j - i)
            stack.append(i)

        # The peak is counted in both halves.
        return max(left[i] + right[i] - h[i] for i in range(n))
