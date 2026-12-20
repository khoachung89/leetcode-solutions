class Solution:
    def canBeTypedWords(self, text: str, brokenLetters: str) -> int:
        broken = set(brokenLetters)
        # A word counts when none of its letters is broken.
        return sum(1 for word in text.split(" ") if broken.isdisjoint(word))
