class Solution:
    def decodeMessage(self, key: str, message: str) -> str:
        table = {" ": " "}
        for ch in key:
            if ch != " " and ch not in table:
                table[ch] = chr(ord("a") + len(table) - 1)
        return "".join(table[ch] for ch in message)
