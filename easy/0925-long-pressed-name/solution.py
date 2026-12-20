class Solution:
    def isLongPressedName(self, name: str, typed: str) -> bool:
        i = 0  # next character of name to match
        for j, ch in enumerate(typed):
            if i < len(name) and name[i] == ch:
                i += 1
            elif j == 0 or ch != typed[j - 1]:
                # neither the next letter of name nor a repeat of the key just pressed
                return False
        return i == len(name)
