class Solution:
    def simplifyPath(self, path: str) -> str:
        stack = []  # directory names from the root down
        for part in path.split("/"):
            if part == "" or part == ".":
                continue  # empty pieces come from repeated slashes
            if part == "..":
                if stack:
                    stack.pop()  # go up; at the root, stay there
            else:
                stack.append(part)  # any other name, "..." included
        return "/" + "/".join(stack)
