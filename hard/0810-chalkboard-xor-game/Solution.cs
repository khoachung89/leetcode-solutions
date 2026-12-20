public class Solution
{
    public bool XorGame(int[] nums)
    {
        // Alice wins at once if the XOR is already 0; otherwise she wins exactly when the count is even.
        int x = 0;
        foreach (int v in nums) x ^= v;
        return x == 0 || nums.Length % 2 == 0;
    }
}
