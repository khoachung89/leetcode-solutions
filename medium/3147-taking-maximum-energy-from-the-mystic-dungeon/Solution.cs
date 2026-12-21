public class Solution
{
    public int MaximumEnergy(int[] energy, int k)
    {
        int n = energy.Length;
        var gain = (int[])energy.Clone(); // gain[i]: total collected when starting at i
        for (int i = n - 1 - k; i >= 0; i--) gain[i] += gain[i + k];
        return gain.Max();
    }
}
