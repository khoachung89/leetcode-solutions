public class Solution
{
    public int[] CreateTargetArray(int[] nums, int[] index)
    {
        var target = new List<int>(nums.Length);
        for (int k = 0; k < nums.Length; k++)
        {
            target.Insert(index[k], nums[k]); // shifts the tail right
        }
        return target.ToArray();
    }
}
