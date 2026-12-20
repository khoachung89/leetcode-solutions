from typing import Optional

from structures import GraphNode


class Solution:
    def cloneGraph(self, node: Optional[GraphNode]) -> Optional[GraphNode]:
        if node is None:
            return None
        clones = {node: GraphNode(node.val)}  # original -> copy, also the "visited" set
        queue = [node]
        head = 0
        while head < len(queue):
            cur = queue[head]
            head += 1
            for nb in cur.neighbors:
                if nb not in clones:
                    clones[nb] = GraphNode(nb.val)
                    queue.append(nb)
                clones[cur].neighbors.append(clones[nb])
        return clones[node]
