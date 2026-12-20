class Solution:
    def lengthLongestPath(self, input: str) -> int:
        # prefix[d] = length of the path to the current directory at depth d,
        # including the trailing slash.
        prefix = [0]
        best = 0
        for line in input.split("\n"):
            name = line.lstrip("\t")
            depth = len(line) - len(name)
            if "." in name:
                best = max(best, prefix[depth] + len(name))
            else:
                del prefix[depth + 1:]
                prefix.append(prefix[depth] + len(name) + 1)
        return best
