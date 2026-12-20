from typing import List


class Solution:
    def removeSubfolders(self, folder: List[str]) -> List[str]:
        result = []
        for path in sorted(folder):
            # after sorting, a sub-folder comes right after its parent (or another sub-folder of it)
            if not result or not path.startswith(result[-1] + "/"):
                result.append(path)
        return result
