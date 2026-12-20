from collections import defaultdict
from typing import Dict, List


class Solution:
    def findDuplicate(self, paths: List[str]) -> List[List[str]]:
        by_content: Dict[str, List[str]] = defaultdict(list)  # content -> full paths
        for entry in paths:
            parts = entry.split(" ")
            directory = parts[0]
            for f in parts[1:]:
                open_at = f.index("(")
                name, content = f[:open_at], f[open_at + 1 : -1]
                by_content[content].append(directory + "/" + name)
        return [group for group in by_content.values() if len(group) > 1]
