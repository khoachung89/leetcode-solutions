class Solution:
    def decodeString(self, s: str) -> str:
        stack = []  # (text before '[', repeat count)
        cur = []
        num = 0
        for ch in s:
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "[":
                stack.append(("".join(cur), num))
                cur, num = [], 0
            elif ch == "]":
                prev, k = stack.pop()
                cur = [prev + "".join(cur) * k]
            else:
                cur.append(ch)
        return "".join(cur)
