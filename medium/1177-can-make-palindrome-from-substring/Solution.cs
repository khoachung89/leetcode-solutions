using System.Numerics;

public class Solution
{
    public IList<bool> CanMakePaliQueries(string s, int[][] queries)
    {
        // prefix[i] has bit c set when letter c occurs an odd number of times in s[0..i).
        var prefix = new int[s.Length + 1];
        for (int i = 0; i < s.Length; i++) prefix[i + 1] = prefix[i] ^ (1 << (s[i] - 'a'));

        var res = new List<bool>(queries.Length);
        foreach (var q in queries)
        {
            int odd = BitOperations.PopCount((uint)(prefix[q[1] + 1] ^ prefix[q[0]]));
            // Each replacement fixes two odd letters; one odd letter may stay in the middle.
            res.Add(odd / 2 <= q[2]);
        }
        return res;
    }
}
