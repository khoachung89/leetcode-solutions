class Solution:
    def makeLargestSpecial(self, s: str) -> str:
        blocks = []
        balance = 0
        start = 0
        for i, ch in enumerate(s):
            balance += 1 if ch == "1" else -1
            if balance == 0:
                # s[start..i] is a top-level special block "1" + inner + "0";
                # its inner part is special too, so improve it recursively.
                blocks.append("1" + self.makeLargestSpecial(s[start + 1:i]) + "0")
                start = i + 1
        # Swapping adjacent blocks is allowed, so any order is reachable: take the largest.
        blocks.sort(reverse=True)
        return "".join(blocks)
