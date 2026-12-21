from typing import List


class Solution:
    def validStrings(self, n: int) -> List[str]:
        out: List[str] = []
        buf: List[str] = []

        def build(i: int) -> None:
            if i == n:
                out.append("".join(buf))
                return
            # a '0' is allowed only when the previous character is not '0'
            if i == 0 or buf[-1] == "1":
                buf.append("0")
                build(i + 1)
                buf.pop()
            buf.append("1")  # a '1' is always allowed
            build(i + 1)
            buf.pop()

        build(0)
        return out
