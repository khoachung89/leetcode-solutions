public class Solution
{
    private static bool IsPal(long x)
    {
        string s = x.ToString();
        for (int i = 0, j = s.Length - 1; i < j; i++, j--)
            if (s[i] != s[j]) return false;
        return true;
    }

    public long MinimumCost(int[] nums)
    {
        var arr = (int[])nums.Clone();
        Array.Sort(arr);
        long median = arr[arr.Length / 2];
        // nearest palindromes on both sides of the median (the gap is at most ~10^4)
        long lo = median;
        while (!IsPal(lo)) lo--;
        long hi = median;
        while (!IsPal(hi)) hi++;
        long Cost(long y)
        {
            long s = 0;
            foreach (int x in arr) s += Math.Abs(x - y);
            return s;
        }
        // the total distance is convex in y, so the best palindrome is lo or hi
        return Math.Min(Cost(lo), Cost(hi));
    }
}
