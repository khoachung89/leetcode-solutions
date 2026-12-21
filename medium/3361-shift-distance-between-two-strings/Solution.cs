public class Solution
{
    public long ShiftDistance(string s, string t, int[] nextCost, int[] previousCost)
    {
        // prefix sums over the alphabet written twice, so a wrap-around is a plain range
        var nxt = new long[53];
        var prv = new long[53];
        for (int i = 0; i < 52; i++)
        {
            nxt[i + 1] = nxt[i] + nextCost[i % 26];
            prv[i + 1] = prv[i] + previousCost[i % 26];
        }
        long total = 0;
        for (int i = 0; i < s.Length; i++)
        {
            int x = s[i] - 'a', y = t[i] - 'a';
            long fwd = nxt[y + (y < x ? 26 : 0)] - nxt[x];          // nextCost[x .. y-1]
            long back = prv[x + (x < y ? 26 : 0) + 1] - prv[y + 1];  // previousCost[y+1 .. x]
            total += Math.Min(fwd, back);
        }
        return total;
    }
}
