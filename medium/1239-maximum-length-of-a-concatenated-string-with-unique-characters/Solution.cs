public class Solution
{
    private List<int> masks = new List<int>();
    private int best;

    public int MaxLength(IList<string> arr)
    {
        // keep only words without repeated letters, each as a 26-bit mask
        masks = new List<int>();
        foreach (var word in arr)
        {
            int mask = 0;
            bool ok = true;
            foreach (char ch in word)
            {
                int bit = 1 << (ch - 'a');
                if ((mask & bit) != 0) { ok = false; break; }
                mask |= bit;
            }
            if (ok) masks.Add(mask);
        }
        best = 0;
        Dfs(0, 0);
        return best;
    }

    private void Dfs(int i, int used)
    {
        best = Math.Max(best, System.Numerics.BitOperations.PopCount((uint)used));
        for (int k = i; k < masks.Count; k++)
            if ((used & masks[k]) == 0) Dfs(k + 1, used | masks[k]);
    }
}
