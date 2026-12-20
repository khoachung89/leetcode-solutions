public class TweetCounts
{
    private readonly Dictionary<string, List<int>> times = new(); // tweet name -> sorted list of times

    // First index whose time is >= x (or > x when strict).
    private static int Bound(List<int> a, int x, bool strict)
    {
        int lo = 0, hi = a.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (a[mid] < x || (strict && a[mid] == x)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public void RecordTweet(string tweetName, int time)
    {
        if (!times.TryGetValue(tweetName, out var list)) times[tweetName] = list = new List<int>();
        list.Insert(Bound(list, time, true), time);
    }

    public IList<int> GetTweetCountsPerFrequency(string freq, string tweetName, int startTime, int endTime)
    {
        int size = freq == "minute" ? 60 : freq == "hour" ? 3600 : 86400;
        var counts = new int[(endTime - startTime) / size + 1];
        if (times.TryGetValue(tweetName, out var list))
        {
            // Binary search jumps straight to the tweets inside [startTime, endTime].
            int hi = Bound(list, endTime, true);
            for (int i = Bound(list, startTime, false); i < hi; i++)
                counts[(list[i] - startTime) / size]++;
        }
        return counts;
    }
}
