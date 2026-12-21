class Solution:
    def answerString(self, word: str, numFriends: int) -> str:
        if numFriends == 1:
            return word
        longest = len(word) - numFriends + 1  # the other friends need at least one letter each
        best = ""
        for i in range(len(word)):
            cand = word[i:i + longest]
            if cand > best:
                best = cand
        return best
