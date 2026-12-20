from typing import List


class Solution:
    def splitIntoFibonacci(self, num: str) -> List[int]:
        limit = 2 ** 31 - 1
        n = len(num)
        seq: List[int] = []

        def dfs(i: int) -> bool:
            if i == n:
                return len(seq) >= 3
            val = 0
            for j in range(i, n):
                if j > i and num[i] == "0":
                    break  # a piece longer than one digit may not start with 0
                val = val * 10 + ord(num[j]) - 48
                if val > limit:
                    break
                if len(seq) >= 2:
                    need = seq[-1] + seq[-2]
                    if val < need:
                        continue  # read more digits
                    if val > need:
                        break  # longer pieces only grow
                seq.append(val)
                if dfs(j + 1):
                    return True
                seq.pop()
            return False

        return seq if dfs(0) else []
