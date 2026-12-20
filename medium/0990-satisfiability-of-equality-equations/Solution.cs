public class Solution
{
    private readonly int[] parent = new int[26];

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public bool EquationsPossible(string[] equations)
    {
        for (int i = 0; i < 26; i++) parent[i] = i;
        // Pass 1: every "==" merges the two letters' groups.
        foreach (var eq in equations)
        {
            if (eq[1] == '=') parent[Find(eq[0] - 'a')] = Find(eq[3] - 'a');
        }
        // Pass 2: a "!=" between letters of the same group is a contradiction.
        foreach (var eq in equations)
        {
            if (eq[1] == '!' && Find(eq[0] - 'a') == Find(eq[3] - 'a')) return false;
        }
        return true;
    }
}
