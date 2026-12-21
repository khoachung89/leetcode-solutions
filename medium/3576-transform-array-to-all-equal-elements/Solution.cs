public class Solution
{
    public bool CanMakeEqual(int[] nums, int k)
    {
        int n = nums.Length;
        foreach (int target in new[] { 1, -1 })
        {
            var arr = (int[])nums.Clone();
            int ops = 0;
            for (int i = 0; i < n - 1; i++)
            {
                if (arr[i] != target)
                {
                    // the only way left to fix position i is to flip the pair (i, i+1)
                    arr[i] = -arr[i];
                    arr[i + 1] = -arr[i + 1];
                    ops++;
                }
            }
            if (arr[n - 1] == target && ops <= k) return true;
        }
        return false;
    }
}
