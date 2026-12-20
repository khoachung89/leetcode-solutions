public class Solution
{
    public bool UniqueOccurrences(int[] arr)
    {
        var freq = new Dictionary<int, int>(); // value -> occurrences
        foreach (int x in arr) freq[x] = freq.GetValueOrDefault(x) + 1;
        return new HashSet<int>(freq.Values).Count == freq.Count;
    }
}
