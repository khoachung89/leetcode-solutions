from typing import List

CAP = 1001  # stands for "any value above 1000"


class Solution:
    def scoreOfStudents(self, s: str, answers: List[int]) -> int:
        nums = [int(ch) for ch in s[0::2]]
        ops = s[1::2]

        # correct value: multiplication before addition, left to right
        correct, term = 0, nums[0]
        for op, x in zip(ops, nums[1:]):
            if op == "*":
                term *= x
            else:
                correct += term
                term = x
        correct += term

        n = len(nums)
        # dp[i][j]: every value nums[i..j] can take under some bracketing, capped at CAP
        dp = [[set() for _ in range(n)] for _ in range(n)]
        for i in range(n):
            dp[i][i].add(nums[i])
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                cur = dp[i][j]
                for k in range(i, j):  # ops[k] joins nums[i..k] and nums[k+1..j]
                    left, right = dp[i][k], dp[k + 1][j]
                    if ops[k] == "+":
                        for a in left:
                            for b in right:
                                cur.add(min(a + b, CAP))
                    else:
                        for a in left:
                            for b in right:
                                cur.add(min(a * b, CAP))
        possible = dp[0][n - 1]

        score = 0
        for ans in answers:
            if ans == correct:
                score += 5
            elif ans in possible:
                score += 2
        return score
