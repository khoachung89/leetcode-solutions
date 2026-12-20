class Solution:
    def isValid(self, code: str) -> bool:
        n = len(code)
        stack = []  # names of the open tags, innermost last
        i = 0
        while i < n:
            # Everything must sit inside the single outer tag.
            if i > 0 and not stack:
                return False
            if code.startswith("<![CDATA[", i):
                if not stack:
                    return False
                j = code.find("]]>", i + 9)
                if j < 0:
                    return False
                i = j + 3  # CDATA content is skipped as plain text
            elif code.startswith("</", i):
                j = code.find(">", i + 2)
                if j < 0:
                    return False
                name = code[i + 2:j]
                if not stack or stack[-1] != name:
                    return False
                stack.pop()
                i = j + 1
            elif code[i] == "<":
                j = code.find(">", i + 1)
                if j < 0:
                    return False
                name = code[i + 1:j]
                if not (1 <= len(name) <= 9 and all("A" <= c <= "Z" for c in name)):
                    return False
                stack.append(name)
                i = j + 1
            else:
                if not stack:
                    return False
                i += 1
        return n > 0 and not stack
