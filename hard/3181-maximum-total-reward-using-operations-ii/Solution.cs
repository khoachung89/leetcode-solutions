using System.Numerics;

public class Solution
{
    public int MaxTotalReward(int[] rewardValues)
    {
        var vals = rewardValues.Distinct().OrderBy(x => x).ToArray();
        int m = vals[vals.Length - 1];
        var bits = new ulong[(2 * m >> 6) + 2]; // bit s set when total s is reachable
        bits[0] = 1;
        foreach (int v in vals)
        {
            // v may be added only to totals below v: copy bits [0, v) shifted up by v
            int ws = v >> 6, bs = v & 63, last = (v - 1) >> 6;
            for (int w = last; w >= 0; w--)
            {
                ulong src = bits[w];
                if (w == last)
                {
                    int keep = v - (w << 6); // 1..64 bits of this word lie below v
                    if (keep < 64) src &= (1UL << keep) - 1;
                }
                if (src == 0) continue;
                bits[w + ws] |= src << bs;
                if (bs != 0) bits[w + ws + 1] |= src >> (64 - bs);
            }
        }
        for (int w = bits.Length - 1; w >= 0; w--)
        {
            if (bits[w] != 0) return w * 64 + 63 - BitOperations.LeadingZeroCount(bits[w]);
        }
        return 0;
    }
}
