public class MyHashSet
{
    private const int Size = 1009; // a prime number of buckets spreads keys evenly
    private readonly List<int>[] buckets = new List<int>[Size];

    public MyHashSet()
    {
        for (int i = 0; i < Size; i++) buckets[i] = new List<int>();
    }

    private List<int> Bucket(int key) => buckets[key % Size];

    public void Add(int key)
    {
        var b = Bucket(key);
        if (!b.Contains(key)) b.Add(key);
    }

    public void Remove(int key) => Bucket(key).Remove(key);

    public bool Contains(int key) => Bucket(key).Contains(key);
}
