from typing import List


class Fenwick:
    def __init__(self, n: int):
        self.n = n
        self.tree = [0] * (n + 1)

    def add(self, i: int) -> None:
        while i <= self.n:
            self.tree[i] += 1
            i += i & -i

    def prefix(self, i: int) -> int:
        s = 0
        while i > 0:
            s += self.tree[i]
            i -= i & -i
        return s


class Solution:
    def resultArray(self, nums: List[int]) -> List[int]:
        ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
        m = len(ranks)
        t1, t2 = Fenwick(m), Fenwick(m)
        arr1, arr2 = [nums[0]], [nums[1]]
        t1.add(ranks[nums[0]])
        t2.add(ranks[nums[1]])
        for x in nums[2:]:
            r = ranks[x]
            g1 = len(arr1) - t1.prefix(r)  # elements of arr1 greater than x
            g2 = len(arr2) - t2.prefix(r)
            if g1 > g2 or (g1 == g2 and len(arr1) <= len(arr2)):
                arr1.append(x)
                t1.add(r)
            else:
                arr2.append(x)
                t2.add(r)
        return arr1 + arr2
