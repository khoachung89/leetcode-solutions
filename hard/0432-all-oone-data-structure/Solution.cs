public class AllOne
{
    private class Bucket
    {
        public int Count;
        public readonly HashSet<string> Keys = new();
        public Bucket Prev, Next;
        public Bucket(int count = 0) { Count = count; }
    }

    // buckets sorted by count; head.Next has the smallest count, tail.Prev the largest
    private readonly Bucket head = new();
    private readonly Bucket tail = new();
    private readonly Dictionary<string, Bucket> where = new(); // key -> bucket holding it

    public AllOne()
    {
        head.Next = tail;
        tail.Prev = head;
    }

    private static Bucket InsertAfter(Bucket node, int count)
    {
        var b = new Bucket(count) { Prev = node, Next = node.Next };
        node.Next.Prev = b;
        node.Next = b;
        return b;
    }

    private static void RemoveIfEmpty(Bucket b)
    {
        if (b.Keys.Count == 0)
        {
            b.Prev.Next = b.Next;
            b.Next.Prev = b.Prev;
        }
    }

    public void Inc(string key)
    {
        var cur = where.TryGetValue(key, out var b) ? b : head; // a new key sits "before" count 1
        var nxt = cur.Next;
        if (nxt == tail || nxt.Count != cur.Count + 1) nxt = InsertAfter(cur, cur.Count + 1);
        nxt.Keys.Add(key);
        where[key] = nxt;
        if (cur != head)
        {
            cur.Keys.Remove(key);
            RemoveIfEmpty(cur);
        }
    }

    public void Dec(string key)
    {
        var cur = where[key];
        if (cur.Count == 1)
        {
            where.Remove(key);
        }
        else
        {
            var prv = cur.Prev;
            if (prv == head || prv.Count != cur.Count - 1) prv = InsertAfter(prv, cur.Count - 1);
            prv.Keys.Add(key);
            where[key] = prv;
        }
        cur.Keys.Remove(key);
        RemoveIfEmpty(cur);
    }

    public string GetMaxKey() => tail.Prev == head ? "" : tail.Prev.Keys.First();

    public string GetMinKey() => head.Next == tail ? "" : head.Next.Keys.First();
}
