public class Solution
{
    public int[] RotateElements(int[] nums, int k)
    {
        var vals = nums.Where(x => x >= 0).ToArray();
        var res = (int[])nums.Clone();
        if (vals.Length == 0) return res;
        int s = k % vals.Length, j = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] >= 0) res[i] = vals[(s + j++) % vals.Length];
        }
        return res;
    }
}
