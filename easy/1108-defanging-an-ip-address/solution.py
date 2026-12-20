class Solution:
    def defangIPaddr(self, address: str) -> str:
        parts = []
        for ch in address:
            parts.append("[.]" if ch == "." else ch)
        return "".join(parts)
