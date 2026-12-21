class Solution:
    def reverseByType(self, s: str) -> str:
        letters = [c for c in s if c.islower()]
        others = [c for c in s if not c.islower()]
        res = []
        for c in s:
            # pop() takes from the end, which reads each group in reverse
            res.append(letters.pop() if c.islower() else others.pop())
        return "".join(res)
