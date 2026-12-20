class Solution:
    def minimizedStringLength(self, s: str) -> int:
        # every repeat of a character can be deleted, one copy of each always stays
        return len(set(s))
