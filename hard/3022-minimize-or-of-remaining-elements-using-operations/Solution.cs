public class Solution
{
    public int MinOrAfterOperations(int[] nums, int k)
    {
        int zeroMask = 0; // bits we have managed to force to 0 in the final OR
        int answer = 0;
        for (int bit = 29; bit >= 0; bit--)
        {
            int trial = zeroMask | (1 << bit);
            // Greedily cut the array into groups whose AND clears every bit of trial.
            // Each element merged into an unfinished group costs one operation.
            int ops = 0;
            int cur = trial;
            foreach (int v in nums)
            {
                cur &= v & trial;
                if (cur != 0) ops++;
                else cur = trial; // group finished, start a new one
            }
            if (ops <= k) zeroMask = trial;
            else answer |= 1 << bit;
        }
        return answer;
    }
}
