public class Solution
{
    public double TrimMean(int[] arr)
    {
        var values = (int[])arr.Clone();
        Array.Sort(values);
        int cut = values.Length / 20; // 5% of the length; the length is a multiple of 20
        long sum = 0;
        for (int i = cut; i < values.Length - cut; i++) sum += values[i];
        return (double)sum / (values.Length - 2 * cut);
    }
}
