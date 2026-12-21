public class Solution
{
    private static int PowMod(int b, int e, int mod)
    {
        // fast exponentiation; all intermediate values stay below 10^6
        long result = 1 % mod, x = b % mod;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * x % mod;
            x = x * x % mod;
            e >>= 1;
        }
        return (int)result;
    }

    public IList<int> GetGoodIndices(int[][] variables, int target)
    {
        var good = new List<int>();
        for (int i = 0; i < variables.Length; i++)
        {
            var v = variables[i];
            int inner = PowMod(v[0], v[1], 10); // last digit of a^b
            if (PowMod(inner, v[2], v[3]) == target) good.Add(i);
        }
        return good;
    }
}
