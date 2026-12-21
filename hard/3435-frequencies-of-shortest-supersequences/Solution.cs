public class Solution
{
    public IList<IList<int>> Supersequences(string[] words)
    {
        // Compress the letters that occur into indexes 0..m-1.
        var letters = words.SelectMany(w => w).Distinct().OrderBy(c => c).ToArray();
        var idx = new Dictionary<char, int>();
        for (int i = 0; i < letters.Length; i++) idx[letters[i]] = i;
        int m = letters.Length;
        var outMask = new int[m]; // outMask[u]: bitmask of letters that must follow u
        foreach (var w in words) outMask[idx[w[0]]] |= 1 << idx[w[1]]; // "aa" gives a self-loop

        // dag[mask]: the letters in mask can each appear once (the induced graph is acyclic).
        int full = 1 << m;
        var dag = new bool[full];
        var pop = new int[full];
        dag[0] = true;
        for (int mask = 1; mask < full; mask++)
        {
            pop[mask] = pop[mask >> 1] + (mask & 1);
            for (int rest = mask; rest != 0; rest &= rest - 1)
            {
                int low = rest & -rest;
                int v = System.Numerics.BitOperations.TrailingZeroCount(low);
                // v can go last if nothing in mask must follow it.
                if ((outMask[v] & mask) == 0 && dag[mask ^ low])
                {
                    dag[mask] = true;
                    break;
                }
            }
        }

        // Letters outside the single-use set appear twice (once at each end),
        // so the shortest supersequences keep the largest acyclic sets.
        int best = 0;
        for (int mask = 0; mask < full; mask++) if (dag[mask] && pop[mask] > best) best = pop[mask];
        var result = new List<IList<int>>();
        for (int mask = 0; mask < full; mask++)
        {
            if (!dag[mask] || pop[mask] != best) continue;
            var freq = new int[26];
            for (int i = 0; i < m; i++) freq[letters[i] - 'a'] = ((mask >> i) & 1) == 1 ? 1 : 2;
            result.Add(freq.ToList());
        }
        return result;
    }
}
