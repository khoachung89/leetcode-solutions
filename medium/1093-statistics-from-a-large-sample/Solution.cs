public class Solution
{
    public double[] SampleStats(int[] count)
    {
        long total = 0, sum = 0;
        int minimum = -1, maximum = -1, mode = 0;
        for (int k = 0; k < 256; k++)
        {
            if (count[k] == 0) continue;
            if (minimum < 0) minimum = k;
            maximum = k;
            total += count[k];
            sum += (long)k * count[k];
            if (count[k] > count[mode]) mode = k;
        }
        double median = (ValueAt(count, (total - 1) / 2) + ValueAt(count, total / 2)) / 2.0;
        return new double[] { minimum, maximum, (double)sum / total, median, mode };
    }

    // The value at this 0-based position of the sorted sample.
    private static int ValueAt(int[] count, long index)
    {
        long seen = 0;
        for (int k = 0; k < 256; k++)
        {
            seen += count[k];
            if (seen > index) return k;
        }
        return 255;
    }
}
