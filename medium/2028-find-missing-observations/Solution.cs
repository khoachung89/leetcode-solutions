public class Solution
{
    public int[] MissingRolls(int[] rolls, int mean, int n)
    {
        int need = mean * (rolls.Length + n) - rolls.Sum();
        if (need < n || need > 6 * n) return new int[0];
        // spread the total evenly: everyone gets the base, the first `extra` get one more
        int baseValue = need / n, extra = need % n;
        var result = new int[n];
        for (int i = 0; i < n; i++) result[i] = i < extra ? baseValue + 1 : baseValue;
        return result;
    }
}
