public class Solution
{
    public long MinArraySum(int[] nums)
    {
        int top = nums.Max();
        var present = new bool[top + 1];
        foreach (int x in nums) present[x] = true;
        var best = new int[top + 1]; // smallest value of nums that divides m
        for (int d = 1; d <= top; d++)
        {
            if (!present[d]) continue;
            for (int m = d; m <= top; m += d)
                if (best[m] == 0) best[m] = d;
        }
        long sum = 0;
        foreach (int x in nums) sum += best[x];
        return sum;
    }
}
