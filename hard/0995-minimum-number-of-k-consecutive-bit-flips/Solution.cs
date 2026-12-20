public class Solution
{
    public int MinKBitFlips(int[] nums, int k)
    {
        int n = nums.Length;
        var ends = new int[n + 1]; // ends[i] = flips whose window stops just before i
        int active = 0; // flips that currently cover index i
        int flips = 0;
        for (int i = 0; i < n; i++)
        {
            active -= ends[i];
            // The bit's current value is nums[i] toggled once per active flip.
            if ((nums[i] + active) % 2 == 0)
            {
                // it reads 0: the leftmost 0 must be flipped here
                if (i + k > n) return -1;
                active++;
                ends[i + k]++;
                flips++;
            }
        }
        return flips;
    }
}
