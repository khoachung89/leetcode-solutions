from structures import NestedInteger  # LeetCode's NestedInteger: add, setInteger, isInteger, ...


class Solution:
    def deserialize(self, s: str) -> NestedInteger:
        if s[0] != "[":
            return NestedInteger(int(s))  # a bare integer
        stack = []  # the lists that are open right now, innermost last
        result = None
        i, n = 0, len(s)
        while i < n:
            c = s[i]
            if c == "[":
                stack.append(NestedInteger())  # an empty list
            elif c == "-" or c.isdigit():
                j = i + 1
                while j < n and s[j].isdigit():
                    j += 1
                stack[-1].add(NestedInteger(int(s[i:j])))
                i = j
                continue
            elif c == "]":
                done = stack.pop()
                if stack:
                    stack[-1].add(done)  # a finished inner list joins its parent
                else:
                    result = done  # the outermost list is closed
            i += 1  # "," needs no action
        return result
