public class Solution
{
    public int FindLeastNumOfUniqueInts(int[] arr, int k)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in arr) count[x] = count.GetValueOrDefault(x) + 1;
        var freqs = count.Values.ToList();
        freqs.Sort(); // rarest values first
        int remaining = freqs.Count;
        foreach (int f in freqs)
        {
            if (k < f) break; // cannot wipe out this value (or any later, larger one)
            k -= f;
            remaining--;
        }
        return remaining;
    }
}
