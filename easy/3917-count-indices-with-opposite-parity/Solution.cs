public class Solution
{
    public int[] CountOppositeParity(int[] nums)
    {
        var answer = new int[nums.Length];
        var seen = new int[2]; // how many even / odd values lie to the right
        for (int i = nums.Length - 1; i >= 0; i--)
        {
            int p = nums[i] % 2;
            answer[i] = seen[1 - p];
            seen[p]++;
        }
        return answer;
    }
}
