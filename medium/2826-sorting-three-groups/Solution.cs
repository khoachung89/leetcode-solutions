public class Solution
{
    public int MinimumOperations(IList<int> nums)
    {
        // f[v]: fewest removals so the kept prefix is non-decreasing and ends
        // in group v (or keeps nothing above v), for v = 1, 2, 3.
        int f1 = 0, f2 = 0, f3 = 0;
        foreach (int x in nums)
        {
            int n1 = f1 + (x != 1 ? 1 : 0);
            int n2 = Math.Min(f1, f2) + (x != 2 ? 1 : 0);
            int n3 = Math.Min(f1, Math.Min(f2, f3)) + (x != 3 ? 1 : 0);
            f1 = n1;
            f2 = n2;
            f3 = n3;
        }
        return Math.Min(f1, Math.Min(f2, f3));
    }
}
