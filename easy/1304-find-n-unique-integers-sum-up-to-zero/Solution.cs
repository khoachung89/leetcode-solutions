public class Solution
{
    public int[] SumZero(int n)
    {
        // Pair every k with -k; an odd n also gets a 0 in the middle.
        var res = new int[n];
        int i = 0;
        for (int k = 1; k <= n / 2; k++)
        {
            res[i++] = k;
            res[i++] = -k;
        }
        // For an odd n the last slot keeps its default value 0.
        return res;
    }
}
