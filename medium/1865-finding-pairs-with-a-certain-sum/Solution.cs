public class FindSumPairs
{
    private readonly int[] nums1; // short array: scanned on every count
    private readonly int[] nums2; // long array: kept as value counts, updated on add
    private readonly Dictionary<int, int> freq = new();

    public FindSumPairs(int[] nums1, int[] nums2)
    {
        this.nums1 = nums1;
        this.nums2 = nums2;
        foreach (int v in nums2) freq[v] = freq.GetValueOrDefault(v) + 1;
    }

    public void Add(int index, int val)
    {
        int old = nums2[index];
        freq[old]--;
        nums2[index] = old + val;
        freq[old + val] = freq.GetValueOrDefault(old + val) + 1;
    }

    public int Count(int tot)
    {
        int pairs = 0;
        foreach (int x in nums1) pairs += freq.GetValueOrDefault(tot - x);
        return pairs;
    }
}
