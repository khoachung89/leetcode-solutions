from structures import ListNode


class Solution:
    def deleteNode(self, node: ListNode) -> None:
        # We cannot reach the previous node, so become the next node and unlink it instead.
        node.val = node.next.val
        node.next = node.next.next
