public class Solution
{
    public long MinTime(int[] skill, int[] mana)
    {
        int n = skill.Length;
        var prefix = new long[n + 1]; // prefix[i] = skill[0] + ... + skill[i-1]
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + skill[i];

        var finish = new long[n]; // time each wizard finishes the previous potion
        foreach (int m in mana)
        {
            // wizard i starts this potion at start + prefix[i] * m, never before finish[i]
            long start = 0;
            for (int i = 0; i < n; i++) start = Math.Max(start, finish[i] - prefix[i] * m);
            for (int i = 0; i < n; i++) finish[i] = start + prefix[i + 1] * m;
        }
        return finish[n - 1];
    }
}
