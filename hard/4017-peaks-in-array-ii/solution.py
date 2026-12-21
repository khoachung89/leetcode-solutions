from typing import List


class Solution:
    def countOfPeaks(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)

        def is_peak(i: int) -> bool:
            return 0 < i < n - 1 and nums[i] > nums[i - 1] and nums[i] > nums[i + 1]

        # Node = (good pairs inside, first peak, last peak, lo, hi); -1 means no peak.
        def leaf(i: int):
            p = i if is_peak(i) else -1
            return (0, p, p, i, i)

        def merge(a, b):
            cnt_a, fp_a, lp_a, lo_a, hi_a = a
            cnt_b, fp_b, lp_b, lo_b, hi_b = b
            len_a, len_b = hi_a - lo_a + 1, hi_b - lo_b + 1
            # A crossing pair (i in a, j in b) is bad when no peak lies strictly between.
            bad_i = hi_a - lp_a + 1 if lp_a >= 0 else len_a
            bad_j = fp_b - lo_b + 1 if fp_b >= 0 else len_b
            cnt = cnt_a + cnt_b + len_a * len_b - bad_i * bad_j
            return (cnt, fp_a if fp_a >= 0 else fp_b, lp_b if lp_b >= 0 else lp_a, lo_a, hi_b)

        tree = [None] * (4 * n)

        def build(node: int, lo: int, hi: int) -> None:
            if lo == hi:
                tree[node] = leaf(lo)
                return
            mid = (lo + hi) // 2
            build(2 * node, lo, mid)
            build(2 * node + 1, mid + 1, hi)
            tree[node] = merge(tree[2 * node], tree[2 * node + 1])

        def update(node: int, lo: int, hi: int, pos: int) -> None:
            if lo == hi:
                tree[node] = leaf(lo)
                return
            mid = (lo + hi) // 2
            if pos <= mid:
                update(2 * node, lo, mid, pos)
            else:
                update(2 * node + 1, mid + 1, hi, pos)
            tree[node] = merge(tree[2 * node], tree[2 * node + 1])

        def query(node: int, lo: int, hi: int, l: int, r: int):
            if l <= lo and hi <= r:
                return tree[node]
            mid = (lo + hi) // 2
            if r <= mid:
                return query(2 * node, lo, mid, l, r)
            if l > mid:
                return query(2 * node + 1, mid + 1, hi, l, r)
            return merge(query(2 * node, lo, mid, l, r), query(2 * node + 1, mid + 1, hi, l, r))

        build(1, 0, n - 1)
        answer = []
        for t, x, y in queries:
            if t == 1:
                answer.append(query(1, 0, n - 1, x, y)[0])
            else:
                nums[x] = y
                # Only the peak status of x - 1, x and x + 1 can change.
                for p in (x - 1, x, x + 1):
                    if 0 <= p < n:
                        update(1, 0, n - 1, p)
        return answer
