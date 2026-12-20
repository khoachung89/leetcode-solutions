public class Solution
{
    public int[][] FlipAndInvertImage(int[][] image)
    {
        foreach (var row in image)
        {
            int lo = 0, hi = row.Length - 1;
            while (lo <= hi)
            {
                // Swap the mirrored pair and invert both (the middle cell is inverted once).
                int tmp = row[lo];
                row[lo] = row[hi] ^ 1;
                row[hi] = tmp ^ 1;
                lo++;
                hi--;
            }
        }
        return image;
    }
}
