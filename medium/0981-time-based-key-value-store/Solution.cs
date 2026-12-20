public class TimeMap
{
    // key -> parallel lists of timestamps (strictly increasing, as set calls guarantee) and values
    private readonly Dictionary<string, (List<int> times, List<string> vals)> store = new();

    public TimeMap() { }

    public void Set(string key, string value, int timestamp)
    {
        if (!store.TryGetValue(key, out var entry))
        {
            entry = (new List<int>(), new List<string>());
            store[key] = entry;
        }
        entry.times.Add(timestamp);
        entry.vals.Add(value);
    }

    public string Get(string key, int timestamp)
    {
        if (!store.TryGetValue(key, out var entry)) return "";
        // Binary search for the last stored timestamp <= timestamp.
        int lo = 0, hi = entry.times.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (entry.times[mid] <= timestamp) lo = mid + 1;
            else hi = mid;
        }
        return lo > 0 ? entry.vals[lo - 1] : "";
    }
}
