/**
 * LeetCode's Master API (provided by tools/cs/Structures.cs; the test harness passes one in):
 * class Master { public int Guess(string word); }  // matching positions, -1 if word is not in the list
 */
public class Solution
{
    public void FindSecretWord(string[] words, Master master)
    {
        int size = words.Length > 0 ? words[0].Length : 0;
        var candidates = new List<string>(words); // words still consistent with every reply
        while (candidates.Count > 0)
        {
            // Minimax: pick the word whose largest group of candidates (grouped by the reply it would
            // get) is smallest. Any word may be the probe while more than two candidates remain; on a
            // tie a candidate is preferred, because it might be the secret itself.
            IList<string> pool = candidates.Count > 2 ? words : candidates;
            var alive = new HashSet<string>(candidates);
            string best = pool[0];
            int bestWorst = int.MaxValue;
            bool bestOutside = true;
            foreach (var w in pool)
            {
                var groups = new int[size + 1];
                foreach (var v in candidates) groups[Matches(w, v)]++;
                int worst = groups.Max();
                bool outside = !alive.Contains(w);
                if (worst < bestWorst || (worst == bestWorst && bestOutside && !outside))
                {
                    best = w;
                    bestWorst = worst;
                    bestOutside = outside;
                }
            }
            int m = master.Guess(best);
            if (m == size) return;
            // The secret shares exactly m positions with the probe.
            string probe = best;
            candidates = candidates.Where(v => v != probe && Matches(probe, v) == m).ToList();
        }
    }

    private static int Matches(string a, string b)
    {
        int m = 0;
        for (int i = 0; i < a.Length; i++) if (a[i] == b[i]) m++;
        return m;
    }
}
