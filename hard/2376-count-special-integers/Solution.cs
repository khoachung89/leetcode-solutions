public class Solution
{
    // Ways to fill `take` ordered positions from `avail` unused digits.
    private static int Perm(int avail, int take)
    {
        int r = 1;
        for (int i = 0; i < take; i++) r *= avail - i;
        return r;
    }

    public int CountSpecialNumbers(int n)
    {
        string s = n.ToString();
        int L = s.Length;
        int total = 0;
        // Numbers with fewer digits than n: first digit 1-9, the rest distinct.
        for (int len = 1; len < L; len++) total += 9 * Perm(9, len - 1);
        // Numbers with exactly L digits that are <= n: walk n's digits from the left.
        var used = new bool[10];
        for (int i = 0; i < L; i++)
        {
            int d = s[i] - '0';
            for (int x = i == 0 ? 1 : 0; x < d; x++)
            {
                if (!used[x]) total += Perm(10 - (i + 1), L - i - 1);
            }
            if (used[d]) return total; // n's own prefix repeats a digit
            used[d] = true;
        }
        return total + 1; // n itself has distinct digits
    }
}
