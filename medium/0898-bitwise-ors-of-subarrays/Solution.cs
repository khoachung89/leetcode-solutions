public class Solution
{
    public int SubarrayBitwiseORs(int[] arr)
    {
        var seen = new HashSet<int>();
        var cur = new HashSet<int>(); // OR values of all subarrays ending at the current index
        foreach (int x in arr)
        {
            // Extending a subarray only adds bits, so there are at most ~30 distinct values here.
            var next = new HashSet<int> { x };
            foreach (int y in cur) next.Add(y | x);
            cur = next;
            seen.UnionWith(cur);
        }
        return seen.Count;
    }
}
