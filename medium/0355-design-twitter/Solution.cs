public class Twitter
{
    private const int FeedSize = 10;
    private int time = 0; // global clock: a bigger stamp means a newer tweet
    private readonly Dictionary<int, List<(int stamp, int id)>> tweets = new(); // oldest first
    private readonly Dictionary<int, HashSet<int>> follows = new(); // follower -> followees

    public Twitter() { }

    public void PostTweet(int userId, int tweetId)
    {
        if (!tweets.TryGetValue(userId, out var lst)) tweets[userId] = lst = new List<(int, int)>();
        lst.Add((time++, tweetId));
    }

    public IList<int> GetNewsFeed(int userId)
    {
        // Each source's tweet list is sorted by time, so do a k-way merge from the
        // newest end: a max-heap (priority = -stamp) holds the newest not-yet-taken tweet of each source.
        var sources = follows.TryGetValue(userId, out var f) ? new HashSet<int>(f) : new HashSet<int>();
        sources.Add(userId);
        var heap = new PriorityQueue<(int u, int i), int>();
        foreach (int u in sources)
        {
            if (tweets.TryGetValue(u, out var lst) && lst.Count > 0)
                heap.Enqueue((u, lst.Count - 1), -lst[^1].stamp);
        }
        var feed = new List<int>();
        while (heap.Count > 0 && feed.Count < FeedSize)
        {
            var (u, i) = heap.Dequeue();
            var lst = tweets[u];
            feed.Add(lst[i].id);
            if (i > 0) heap.Enqueue((u, i - 1), -lst[i - 1].stamp);
        }
        return feed;
    }

    public void Follow(int followerId, int followeeId)
    {
        if (followerId == followeeId) return;
        if (!follows.TryGetValue(followerId, out var s)) follows[followerId] = s = new HashSet<int>();
        s.Add(followeeId);
    }

    public void Unfollow(int followerId, int followeeId)
    {
        if (follows.TryGetValue(followerId, out var s)) s.Remove(followeeId);
    }
}
