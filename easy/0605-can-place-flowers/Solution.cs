public class Solution
{
    public bool CanPlaceFlowers(int[] flowerbed, int n)
    {
        int m = flowerbed.Length;
        bool prevPlanted = false; // whether the plot just before i holds a flower (after our plantings)
        for (int i = 0; i < m && n > 0; i++)
        {
            if (flowerbed[i] == 1)
            {
                prevPlanted = true;
            }
            else
            {
                bool nextEmpty = i + 1 == m || flowerbed[i + 1] == 0;
                if (!prevPlanted && nextEmpty)
                {
                    n--; // plant here greedily
                    prevPlanted = true;
                }
                else
                {
                    prevPlanted = false;
                }
            }
        }
        return n <= 0;
    }
}
