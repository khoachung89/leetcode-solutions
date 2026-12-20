public class Solution
{
    public int CountLargestGroup(int n)
    {
        // Digit sums of 1..10^4 are at most 36.
        var size = new int[37];
        for (int x = 1; x <= n; x++)
        {
            int s = 0;
            for (int y = x; y > 0; y /= 10) s += y % 10;
            size[s]++;
        }
        int largest = size.Max();
        return size.Count(v => v == largest);
    }
}
