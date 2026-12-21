public class Solution
{
    public long MaxValue(int[] nums)
    {
        // w[t] = +nums[t] at even t, -nums[t] at odd t; W[t] = w[0] + ... + w[t-1].
        // Left-rotating nums[l..r] changes the pulse by
        //   -2 * (W[r+1] - W[l+1]) + (sign(r) - sign(l)) * nums[l].
        const long NEG = long.MinValue / 4;
        long[] bestSame = { NEG, NEG }; // best 2*W[l+1] over l of each parity
        long bestOddL = NEG;  // best 2*W[l+1] + 2*nums[l] over odd l (used by even r)
        long bestEvenL = NEG; // best 2*W[l+1] - 2*nums[l] over even l (used by odd r)
        long W = 0;    // W[r]
        long gain = 0; // doing nothing is allowed
        for (int r = 0; r < nums.Length; r++)
        {
            long x = nums[r];
            int p = r % 2;
            long W1 = W + (p == 0 ? x : -x); // W[r+1]
            if (r > 0)
            {
                long cand = Math.Max(bestSame[p], p == 0 ? bestOddL : bestEvenL);
                gain = Math.Max(gain, cand - 2 * W1);
            }
            bestSame[p] = Math.Max(bestSame[p], 2 * W1);
            if (p == 1) bestOddL = Math.Max(bestOddL, 2 * W1 + 2 * x);
            else bestEvenL = Math.Max(bestEvenL, 2 * W1 - 2 * x);
            W = W1;
        }
        return W + gain;
    }
}
