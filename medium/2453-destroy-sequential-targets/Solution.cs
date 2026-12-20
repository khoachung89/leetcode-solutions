public class Solution
{
    public int DestroyTargets(int[] nums, int space)
    {
        var count = new Dictionary<int, int>(); // remainder -> how many targets share it
        foreach (var x in nums)
        {
            count.TryGetValue(x % space, out int c);
            count[x % space] = c + 1;
        }
        int bestCount = 0, ans = int.MaxValue;
        foreach (var x in nums)
        {
            int c = count[x % space];
            if (c > bestCount || (c == bestCount && x < ans))
            {
                bestCount = c;
                ans = x;
            }
        }
        return ans;
    }
}
