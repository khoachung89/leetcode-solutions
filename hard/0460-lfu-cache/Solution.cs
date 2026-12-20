public class LFUCache
{
    private class Entry
    {
        public int Value;
        public int Freq;
        public LinkedListNode<int> Node; // this key's node in groups[Freq]
    }

    private readonly int capacity;
    private readonly Dictionary<int, Entry> entries = new();
    // use count -> keys with that count, least recently used first
    private readonly Dictionary<int, LinkedList<int>> groups = new();
    private int minFreq; // smallest use count present (valid whenever the cache is not empty)

    public LFUCache(int capacity)
    {
        this.capacity = capacity;
    }

    private void AddToGroup(int key, Entry entry)
    {
        if (!groups.TryGetValue(entry.Freq, out var list))
        {
            list = new LinkedList<int>();
            groups[entry.Freq] = list;
        }
        entry.Node = list.AddLast(key);
    }

    private void Touch(int key, Entry entry)
    {
        // Move key from its count group to the next one, as the most recent entry there.
        var group = groups[entry.Freq];
        group.Remove(entry.Node);
        if (group.Count == 0)
        {
            groups.Remove(entry.Freq);
            if (minFreq == entry.Freq) minFreq++;
        }
        entry.Freq++;
        AddToGroup(key, entry);
    }

    public int Get(int key)
    {
        if (!entries.TryGetValue(key, out var entry)) return -1;
        Touch(key, entry);
        return entry.Value;
    }

    public void Put(int key, int value)
    {
        if (capacity <= 0) return;
        if (entries.TryGetValue(key, out var entry))
        {
            entry.Value = value;
            Touch(key, entry);
            return;
        }
        if (entries.Count >= capacity)
        {
            // Evict the least recently used key among those with the smallest count.
            var group = groups[minFreq];
            int old = group.First.Value;
            group.RemoveFirst();
            if (group.Count == 0) groups.Remove(minFreq);
            entries.Remove(old);
        }
        var fresh = new Entry { Value = value, Freq = 1 };
        entries[key] = fresh;
        AddToGroup(key, fresh);
        minFreq = 1; // a new key always has the smallest count
    }
}
