public class Solution
{
    public int CountPermutations(int[] complexity)
    {
        const long Mod = 1_000_000_007;
        long ans = 1;
        for (int i = 1; i < complexity.Length; i++)
        {
            if (complexity[i] <= complexity[0]) return 0; // nothing can ever unlock computer i
            ans = ans * i % Mod;
        }
        return (int)ans;
    }
}
