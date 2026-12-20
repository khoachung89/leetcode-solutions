public class MyHashMap
{
    private const int Size = 1009; // a prime number of buckets spreads keys evenly
    // each bucket is a list of (key, value) entries; int[2] so the value can be updated in place
    private readonly List<int[]>[] buckets = new List<int[]>[Size];

    public MyHashMap()
    {
        for (int i = 0; i < Size; i++) buckets[i] = new List<int[]>();
    }

    public void Put(int key, int value)
    {
        var b = buckets[key % Size];
        foreach (var pair in b)
        {
            if (pair[0] == key) { pair[1] = value; return; } // existing key: overwrite
        }
        b.Add(new[] { key, value });
    }

    public int Get(int key)
    {
        foreach (var pair in buckets[key % Size])
        {
            if (pair[0] == key) return pair[1];
        }
        return -1;
    }

    public void Remove(int key)
    {
        var b = buckets[key % Size];
        for (int i = 0; i < b.Count; i++)
        {
            if (b[i][0] == key)
            {
                b[i] = b[b.Count - 1]; // order inside a bucket does not matter
                b.RemoveAt(b.Count - 1);
                return;
            }
        }
    }
}
