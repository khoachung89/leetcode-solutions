class Solution:
    def checkString(self, s: str) -> bool:
        # Valid exactly when no 'a' comes right after a 'b'.
        return "ba" not in s
