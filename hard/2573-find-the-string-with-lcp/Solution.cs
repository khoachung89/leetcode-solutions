public class Solution
{
    public string FindTheString(int[][] lcp)
    {
        int n = lcp.Length;
        var word = new char[n];
        char next = 'a';
        // Greedy: the first unassigned position gets the smallest unused letter, and every
        // later position j with lcp[i][j] > 0 must share that letter.
        for (int i = 0; i < n; i++)
        {
            if (word[i] != '\0') continue;
            if (next > 'z') return "";
            for (int j = i; j < n; j++)
            {
                if (lcp[i][j] > 0) word[j] = next;
            }
            next++;
        }
        // Verify: rebuild the LCP table of `word` from the bottom-right corner and compare.
        for (int i = n - 1; i >= 0; i--)
        {
            for (int j = n - 1; j >= 0; j--)
            {
                int expected;
                if (word[i] != word[j]) expected = 0;
                else if (i == n - 1 || j == n - 1) expected = 1;
                else expected = lcp[i + 1][j + 1] + 1;
                if (lcp[i][j] != expected) return "";
            }
        }
        return new string(word);
    }
}
