import heapq
from typing import Dict, List, Set, Tuple


class Twitter:
    FEED_SIZE = 10

    def __init__(self):
        self.time = 0  # global clock: a bigger stamp means a newer tweet
        self.tweets: Dict[int, List[Tuple[int, int]]] = {}  # user -> [(stamp, tweetId)], oldest first
        self.follows: Dict[int, Set[int]] = {}  # follower -> followees

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.tweets.setdefault(userId, []).append((self.time, tweetId))
        self.time += 1

    def getNewsFeed(self, userId: int) -> List[int]:
        # Each source's tweet list is sorted by time, so do a k-way merge from the
        # newest end: a max-heap holds the newest not-yet-taken tweet of each source.
        sources = self.follows.get(userId, set()) | {userId}
        heap = []
        for u in sources:
            lst = self.tweets.get(u)
            if lst:
                i = len(lst) - 1
                heap.append((-lst[i][0], lst[i][1], u, i))
        heapq.heapify(heap)
        feed = []
        while heap and len(feed) < self.FEED_SIZE:
            _, tweet_id, u, i = heapq.heappop(heap)
            feed.append(tweet_id)
            if i > 0:
                stamp, tid = self.tweets[u][i - 1]
                heapq.heappush(heap, (-stamp, tid, u, i - 1))
        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId != followeeId:
            self.follows.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.follows.get(followerId, set()).discard(followeeId)
