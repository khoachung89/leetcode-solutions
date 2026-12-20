from typing import List


class Solution:
    def handleQuery(self, nums1: List[int], nums2: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums1)
        ones = [0] * (4 * n)   # number of 1s in each segment
        flip = [False] * (4 * n)  # pending flip for the children

        def build(node: int, lo: int, hi: int) -> None:
            if lo == hi:
                ones[node] = nums1[lo]
                return
            mid = (lo + hi) // 2
            build(2 * node, lo, mid)
            build(2 * node + 1, mid + 1, hi)
            ones[node] = ones[2 * node] + ones[2 * node + 1]

        def apply(node: int, lo: int, hi: int) -> None:
            ones[node] = (hi - lo + 1) - ones[node]
            flip[node] = not flip[node]

        def update(node: int, lo: int, hi: int, l: int, r: int) -> None:
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                apply(node, lo, hi)
                return
            mid = (lo + hi) // 2
            if flip[node]:
                apply(2 * node, lo, mid)
                apply(2 * node + 1, mid + 1, hi)
                flip[node] = False
            update(2 * node, lo, mid, l, r)
            update(2 * node + 1, mid + 1, hi, l, r)
            ones[node] = ones[2 * node] + ones[2 * node + 1]

        build(1, 0, n - 1)
        total = sum(nums2)
        answer = []
        for t, a, b in queries:
            if t == 1:
                update(1, 0, n - 1, a, b)
            elif t == 2:
                total += a * ones[1]
            else:
                answer.append(total)
        return answer
