class Solution:
    def calculateScore(self, s: str) -> int:
        stacks = [[] for _ in range(26)]  # unmarked indexes of each letter, newest on top
        score = 0
        for i, ch in enumerate(s):
            c = ord(ch) - 97
            mirror = stacks[25 - c]
            if mirror:
                score += i - mirror.pop()  # the closest unmarked mirror letter
            else:
                stacks[c].append(i)
        return score
