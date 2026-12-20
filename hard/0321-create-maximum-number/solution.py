from typing import List


class Solution:
    def maxNumber(self, nums1: List[int], nums2: List[int], k: int) -> List[int]:
        def pick(nums: List[int], t: int) -> List[int]:
            # Largest subsequence of length t, keeping order (monotonic stack).
            drop = len(nums) - t
            stack: List[int] = []
            for x in nums:
                while drop and stack and stack[-1] < x:
                    stack.pop()
                    drop -= 1
                stack.append(x)
            return stack[:t]

        def merge(a: List[int], b: List[int]) -> List[int]:
            out = []
            i = j = 0
            while i < len(a) or j < len(b):
                # Take from the sequence whose remaining suffix is larger.
                if a[i:] > b[j:]:
                    out.append(a[i])
                    i += 1
                else:
                    out.append(b[j])
                    j += 1
            return out

        best: List[int] = []
        for i in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
            cand = merge(pick(nums1, i), pick(nums2, k - i))
            if cand > best:
                best = cand
        return best
