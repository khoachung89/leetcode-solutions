public class Solution
{
    public long FindScore(int[] nums)
    {
        int n = nums.Length;
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => nums[a] != nums[b] ? nums[a].CompareTo(nums[b]) : a.CompareTo(b));
        var marked = new bool[n + 1];
        long score = 0;
        foreach (int i in order)
        {
            if (marked[i]) continue;
            score += nums[i];
            marked[i] = true;
            marked[i + 1] = true;
            if (i > 0) marked[i - 1] = true;
        }
        return score;
    }
}
