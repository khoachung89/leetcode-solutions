public class Solution
{
    public int LongestCommonPrefix(int[] arr1, int[] arr2)
    {
        var prefixes = new HashSet<int>();
        foreach (var v in arr1)
        {
            int x = v;
            while (x > 0 && prefixes.Add(x)) x /= 10; // stop early: shorter prefixes are already in
        }
        int best = 0;
        foreach (var v in arr2)
        {
            int y = v;
            while (y > 0 && !prefixes.Contains(y)) y /= 10;
            if (y > 0) best = Math.Max(best, y.ToString().Length);
        }
        return best;
    }
}
