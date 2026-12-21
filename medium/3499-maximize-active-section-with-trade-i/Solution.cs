public class Solution
{
    public int MaxActiveSectionsAfterTrade(string s)
    {
        int ones = 0;
        foreach (char c in s) if (c == '1') ones++;
        int bestGain = 0;
        int prevZeroRun = 0; // length of the previous block of '0's (0 if none yet)
        int n = s.Length;
        for (int i = 0; i < n;)
        {
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            if (s[i] == '0')
            {
                int run = j - i;
                // erasing the '1' block between two zero runs merges them; then the merged block turns to '1'
                if (prevZeroRun > 0) bestGain = Math.Max(bestGain, prevZeroRun + run);
                prevZeroRun = run;
            }
            i = j;
        }
        return ones + bestGain;
    }
}
