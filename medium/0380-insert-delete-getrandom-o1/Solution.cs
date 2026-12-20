public class RandomizedSet
{
    private readonly List<int> vals = new(); // the elements, in no particular order
    private readonly Dictionary<int, int> pos = new(); // value -> its index in vals

    public bool Insert(int val)
    {
        if (pos.ContainsKey(val)) return false;
        pos[val] = vals.Count;
        vals.Add(val);
        return true;
    }

    public bool Remove(int val)
    {
        if (!pos.Remove(val, out int i)) return false;
        int last = vals[^1];
        vals.RemoveAt(vals.Count - 1); // removing from the end is O(1) ...
        if (i < vals.Count)
        {
            // ... so move the last element into the hole
            vals[i] = last;
            pos[last] = i;
        }
        return true;
    }

    public int GetRandom() => vals[Random.Shared.Next(vals.Count)];
}
