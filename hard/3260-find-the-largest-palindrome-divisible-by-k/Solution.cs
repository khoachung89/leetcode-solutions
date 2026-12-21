using System.Text;

public class Solution
{
    public string LargestPalindrome(int n, int k)
    {
        int half = (n + 1) / 2;
        var pw = new int[n]; // pw[p] = 10^p mod k
        pw[0] = 1 % k;
        for (int p = 1; p < n; p++) pw[p] = pw[p - 1] * 10 % k;
        // w[i]: what one unit of digit at mirrored positions i and n-1-i adds, mod k
        var w = new int[half];
        for (int i = 0; i < half; i++) w[i] = i != n - 1 - i ? (pw[i] + pw[n - 1 - i]) % k : pw[i];
        // can[i, r]: pairs i..half-1 can add exactly r (mod k)
        var can = new bool[half + 1, k];
        can[half, 0] = true;
        for (int i = half - 1; i >= 0; i--)
            for (int r = 0; r < k; r++)
            {
                if (!can[i + 1, r]) continue;
                for (int d = 0; d < 10; d++) can[i, (r + d * w[i]) % k] = true;
            }
        // greedy from the outside in: largest digit that keeps a total of 0 reachable
        var digits = new char[n];
        int need = 0; // what pairs i..half-1 must still add
        for (int i = 0; i < half; i++)
        {
            for (int d = 9; d >= 0; d--)
            {
                int rest = ((need - d * w[i]) % k + k) % k;
                if (can[i + 1, rest])
                {
                    digits[i] = digits[n - 1 - i] = (char)('0' + d);
                    need = rest;
                    break;
                }
            }
        }
        return new string(digits);
    }
}
