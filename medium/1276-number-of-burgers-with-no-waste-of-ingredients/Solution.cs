public class Solution
{
    public IList<int> NumOfBurgers(int tomatoSlices, int cheeseSlices)
    {
        // 4j + 2s = tomato and j + s = cheese  =>  j = (tomato - 2 * cheese) / 2
        long diff = (long)tomatoSlices - 2L * cheeseSlices;
        if (diff < 0 || diff % 2 != 0) return new List<int>();
        long jumbo = diff / 2;
        long small = cheeseSlices - jumbo;
        if (small < 0) return new List<int>();
        return new List<int> { (int)jumbo, (int)small };
    }
}
