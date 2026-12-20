class Solution:
    def areNumbersAscending(self, s: str) -> bool:
        prev = -1
        for token in s.split(" "):
            if token[0].isdigit():
                value = int(token)
                if value <= prev:
                    return False
                prev = value
        return True
