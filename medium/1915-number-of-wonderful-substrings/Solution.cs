public class Solution
{
    public long WonderfulSubstrings(string word)
    {
        var count = new long[1024]; // prefixes seen per parity mask
        count[0] = 1;
        int mask = 0;
        long total = 0;
        foreach (char ch in word)
        {
            mask ^= 1 << (ch - 'a');
            total += count[mask];
            for (int j = 0; j < 10; j++) total += count[mask ^ (1 << j)];
            count[mask]++;
        }
        return total;
    }
}
