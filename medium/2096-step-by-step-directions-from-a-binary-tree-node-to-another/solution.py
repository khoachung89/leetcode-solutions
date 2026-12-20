from typing import Optional

from structures import TreeNode


class Solution:
    def getDirections(self, root: Optional[TreeNode], startValue: int, destValue: int) -> str:
        # Record each node's parent and the step ('L' or 'R') taken from it (values are unique).
        up = {root.val: (None, "")}
        stack = [root]
        while stack:
            node = stack.pop()
            for child, step in ((node.left, "L"), (node.right, "R")):
                if child:
                    up[child.val] = (node.val, step)
                    stack.append(child)

        def path_from_root(value: int) -> str:
            steps = []
            while up[value][0] is not None:
                parent, step = up[value]
                steps.append(step)
                value = parent
            return "".join(reversed(steps))

        s, d = path_from_root(startValue), path_from_root(destValue)
        common = 0  # length of the shared prefix = the path down to the common ancestor
        while common < len(s) and common < len(d) and s[common] == d[common]:
            common += 1
        return "U" * (len(s) - common) + d[common:]
