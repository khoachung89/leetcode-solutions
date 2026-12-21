import heapq


class AuctionSystem:
    def __init__(self):
        self.bids = {}   # (userId, itemId) -> current amount
        self.heaps = {}  # itemId -> heap of (-amount, -userId), may hold stale entries

    def addBid(self, userId: int, itemId: int, bidAmount: int) -> None:
        self.bids[(userId, itemId)] = bidAmount
        heapq.heappush(self.heaps.setdefault(itemId, []), (-bidAmount, -userId))

    def updateBid(self, userId: int, itemId: int, newAmount: int) -> None:
        self.addBid(userId, itemId, newAmount)

    def removeBid(self, userId: int, itemId: int) -> None:
        del self.bids[(userId, itemId)]  # its heap entries become stale

    def getHighestBidder(self, itemId: int) -> int:
        heap = self.heaps.get(itemId)
        while heap:
            amount, user = -heap[0][0], -heap[0][1]
            if self.bids.get((user, itemId)) == amount:
                return user
            heapq.heappop(heap)  # lazy deletion of an outdated bid
        return -1
