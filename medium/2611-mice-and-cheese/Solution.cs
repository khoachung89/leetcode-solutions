public class Solution
{
    public int MiceAndCheese(int[] reward1, int[] reward2, int k)
    {
        int n = reward1.Length;
        var gains = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            total += reward2[i];
            gains[i] = reward1[i] - reward2[i];
        }
        Array.Sort(gains);
        for (int i = 0; i < k; i++) total += gains[n - 1 - i];
        return total;
    }
}
