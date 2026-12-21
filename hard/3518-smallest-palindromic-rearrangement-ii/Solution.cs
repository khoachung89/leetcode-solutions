using System.Text;

public class Solution
{
    public string SmallestPalindrome(string s, int k)
    {
        int n = s.Length;
        var cnt = new int[26];
        for (int i = 0; i < n / 2; i++) cnt[s[i] - 'a']++; // half of every letter
        string mid = n % 2 == 1 ? s[n / 2].ToString() : "";
        long K = k;

        // C(a, b), capped: anything >= K is returned as K
        long Binom(int a, int b)
        {
            b = Math.Min(b, a - b);
            long r = 1;
            for (int i = 0; i < b; i++)
            {
                r = r * (a - i) / (i + 1); // r * (a - i) <= K * a fits easily in a long
                if (r >= K) return K; // C(a, i) only grows while i <= a / 2
            }
            return r;
        }
        // multinomial total! / prod(cnt!), capped at K
        long Arrangements(int total)
        {
            long r = 1;
            foreach (int c in cnt)
            {
                if (c == 0) continue;
                r *= Binom(total, c);
                if (r >= K) return K;
                total -= c;
            }
            return r;
        }

        int remaining = n / 2;
        if (Arrangements(remaining) < K) return "";
        var half = new StringBuilder();
        while (remaining > 0)
        {
            for (int c = 0; c < 26; c++)
            {
                if (cnt[c] == 0) continue;
                cnt[c]--;
                long ways = Arrangements(remaining - 1);
                if (ways >= K)
                {
                    half.Append((char)('a' + c));
                    break;
                }
                K -= ways; // skip every half that starts with this letter
                cnt[c]++;
            }
            remaining--;
        }
        string h = half.ToString();
        char[] rev = h.ToCharArray();
        Array.Reverse(rev);
        return h + mid + new string(rev);
    }
}
