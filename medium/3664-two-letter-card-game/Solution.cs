public class Solution
{
    // max matching where only cards of different classes pair up
    static int Pairs(int total, int biggest, int wild)
    {
        int t = total + wild;
        return Math.Min(t / 2, t - Math.Max(biggest, wild));
    }

    public int Score(string[] cards, char x)
    {
        int both = 0; // cards "xx"
        var first = new int[26]; // cards "x?" by the other letter
        var second = new int[26]; // cards "?x" by the other letter
        foreach (var c in cards)
        {
            char a = c[0], b = c[1];
            if (a == x && b == x) both++;
            else if (a == x) first[b - 'a']++;
            else if (b == x) second[a - 'a']++;
        }
        int s1 = first.Sum(), m1 = first.Max();
        int s2 = second.Sum(), m2 = second.Max();
        int best = 0;
        for (int w = 0; w <= both; w++)
        {
            // w of the "xx" cards join the first group, the rest the second
            best = Math.Max(best, Pairs(s1, m1, w) + Pairs(s2, m2, both - w));
        }
        return best;
    }
}
