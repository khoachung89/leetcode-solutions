public class Solution
{
    public int NumberOfGoodPartitions(int[] nums)
    {
        const long MOD = 1_000_000_007;
        var last = new Dictionary<int, int>(); // last index of each value
        for (int i = 0; i < nums.Length; i++) last[nums[i]] = i;
        int blocks = 0, reach = 0; // reach = furthest last index in the current block
        for (int i = 0; i < nums.Length; i++)
        {
            reach = Math.Max(reach, last[nums[i]]);
            if (i == reach) blocks++; // the block closes here
        }
        // each of the blocks - 1 gaps is either a cut or not
        long ans = 1;
        for (int j = 1; j < blocks; j++) ans = ans * 2 % MOD;
        return (int)ans;
    }
}
