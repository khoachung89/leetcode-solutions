public class Solution
{
    private int[] left;
    private int[][] need;
    private int[] value;

    public int MaxScoreWords(string[] words, char[] letters, int[] score)
    {
        left = new int[26]; // letters still available
        foreach (char ch in letters) left[ch - 'a']++;
        need = new int[words.Length][]; // letter counts of each word
        value = new int[words.Length]; // score of each word
        for (int i = 0; i < words.Length; i++)
        {
            need[i] = new int[26];
            foreach (char ch in words[i])
            {
                need[i][ch - 'a']++;
                value[i] += score[ch - 'a'];
            }
        }
        return Dfs(0);
    }

    private int Dfs(int i)
    {
        if (i == need.Length) return 0;
        int best = Dfs(i + 1); // skip word i
        int[] cnt = need[i];
        bool fits = true;
        for (int k = 0; k < 26; k++) if (cnt[k] > left[k]) fits = false;
        if (fits)
        {
            for (int k = 0; k < 26; k++) left[k] -= cnt[k];
            best = Math.Max(best, value[i] + Dfs(i + 1)); // take word i
            for (int k = 0; k < 26; k++) left[k] += cnt[k]; // undo
        }
        return best;
    }
}
