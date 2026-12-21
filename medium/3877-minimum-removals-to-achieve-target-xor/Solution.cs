public class Solution
{
    public int MinRemovals(int[] nums, int target)
    {
        const int SIZE = 1 << 14; // values and target are below 2^14, so every XOR is too
        // keep[x]: the most elements we can keep with XOR x; -1 if unreachable
        int[] keep = new int[SIZE];
        Array.Fill(keep, -1);
        keep[0] = 0;
        foreach (int v in nums)
        {
            int[] next = (int[])keep.Clone(); // remove v
            for (int x = 0; x < SIZE; x++)
            {
                if (keep[x] >= 0 && keep[x] + 1 > next[x ^ v]) next[x ^ v] = keep[x] + 1; // keep v
            }
            keep = next;
        }
        return keep[target] < 0 ? -1 : nums.Length - keep[target];
    }
}
