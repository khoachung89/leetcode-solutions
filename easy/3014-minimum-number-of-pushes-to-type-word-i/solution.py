class Solution:
    def minimumPushes(self, word: str) -> int:
        # all letters are distinct: 8 keys get one letter each at cost 1, then 8 more at cost 2, ...
        return sum(i // 8 + 1 for i in range(len(word)))
