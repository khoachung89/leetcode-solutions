public class Solution
{
    public int SpecialArray(int[] nums)
    {
        int n = nums.Length;
        // count[v] = how many values equal v, with every value above n lumped into count[n].
        var count = new int[n + 1];
        foreach (int v in nums) count[Math.Min(v, n)]++;
        int atLeast = 0; // how many values are >= x
        for (int x = n; x >= 0; x--)
        {
            atLeast += count[x];
            if (atLeast == x) return x;
        }
        return -1;
    }
}
