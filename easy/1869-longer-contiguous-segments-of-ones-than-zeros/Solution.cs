public class Solution
{
    public bool CheckZeroOnes(string s)
    {
        var best = new int[2]; // longest run of '0' and of '1'
        int run = 0;
        for (int i = 0; i < s.Length; i++)
        {
            run = i > 0 && s[i - 1] == s[i] ? run + 1 : 1;
            int d = s[i] - '0';
            if (run > best[d]) best[d] = run;
        }
        return best[1] > best[0];
    }
}
