class Solution:
    def smallestNumber(self, pattern: str) -> str:
        out = []
        stack = []
        for i in range(len(pattern) + 1):
            stack.append(str(i + 1))
            # an 'I' (or the end) closes a run of 'D's: flush it in reverse
            if i == len(pattern) or pattern[i] == "I":
                while stack:
                    out.append(stack.pop())
        return "".join(out)
