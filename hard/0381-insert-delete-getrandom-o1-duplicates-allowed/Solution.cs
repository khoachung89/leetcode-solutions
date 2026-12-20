public class RandomizedCollection
{
    private readonly List<int> vals = new(); // every copy of every element, in no particular order
    private readonly Dictionary<int, HashSet<int>> pos = new(); // value -> the indexes in vals that hold it

    public bool Insert(int val)
    {
        bool isNew = !pos.TryGetValue(val, out var idxs);
        if (isNew) pos[val] = idxs = new HashSet<int>();
        idxs.Add(vals.Count);
        vals.Add(val);
        return isNew;
    }

    public bool Remove(int val)
    {
        if (!pos.TryGetValue(val, out var idxs)) return false;
        int i = idxs.First(); // any copy will do
        idxs.Remove(i);
        int lastI = vals.Count - 1;
        int last = vals[lastI];
        // Move the last element into slot i, then drop the last slot (both no-ops if i == lastI).
        vals[i] = last;
        pos[last].Add(i);
        pos[last].Remove(lastI);
        vals.RemoveAt(lastI);
        if (idxs.Count == 0) pos.Remove(val);
        return true;
    }

    // Each copy is one slot, so a value is picked with probability proportional to its count.
    public int GetRandom() => vals[Random.Shared.Next(vals.Count)];
}
