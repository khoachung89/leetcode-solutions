class Solution:
    def countMonobit(self, n: int) -> int:
        count = 1  # 0 is written "0"
        ones = 1   # 1, 3, 7, 15, ... (all bits set)
        while ones <= n:
            count += 1
            ones = ones * 2 + 1
        return count
