public class Solution
{
    public bool CanBeEqual(int[] target, int[] arr)
    {
        // Reversals of length 2 are adjacent swaps, which can reach any ordering,
        // so only the multiset of values matters.
        if (target.Length != arr.Length) return false;
        var count = new Dictionary<int, int>();
        foreach (int x in target) count[x] = count.GetValueOrDefault(x) + 1;
        foreach (int x in arr)
        {
            int c = count.GetValueOrDefault(x);
            if (c == 0) return false;
            count[x] = c - 1;
        }
        return true;
    }
}
