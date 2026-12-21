from typing import List


class Solution:
    def concatenatedDivisibility(self, nums: List[int], k: int) -> List[int]:
        nums = sorted(nums)
        n = len(nums)
        full = (1 << n) - 1
        shift = [pow(10, len(str(x)), k) for x in nums]  # 10^digits mod k
        rem = [x % k for x in nums]

        # good[mask][r]: the unused numbers (outside mask) can be appended to a prefix
        # with remainder r so that the whole concatenation is divisible by k
        good = [None] * (1 << n)
        good[full] = [r == 0 for r in range(k)]
        for mask in range(full - 1, -1, -1):
            row = [False] * k
            for r in range(k):
                for i in range(n):
                    if not mask >> i & 1 and good[mask | 1 << i][(r * shift[i] + rem[i]) % k]:
                        row[r] = True
                        break
            good[mask] = row

        if not good[0][0]:
            return []
        # build the answer greedily, smallest usable number first
        answer, mask, r = [], 0, 0
        for _ in range(n):
            for i in range(n):
                if mask >> i & 1:
                    continue
                nr = (r * shift[i] + rem[i]) % k
                if good[mask | 1 << i][nr]:
                    answer.append(nums[i])
                    mask |= 1 << i
                    r = nr
                    break
        return answer
