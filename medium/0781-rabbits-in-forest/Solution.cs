public class Solution
{
    public int NumRabbits(int[] answers)
    {
        // A rabbit answering a belongs to a colour group of exactly a + 1 rabbits.
        // c rabbits giving the same answer a fill ceil(c / (a + 1)) such groups.
        var count = new Dictionary<int, int>();
        foreach (int a in answers) count[a] = count.GetValueOrDefault(a) + 1;
        int total = 0;
        foreach (var (a, c) in count)
        {
            int size = a + 1;
            int groups = (c + size - 1) / size;
            total += groups * size;
        }
        return total;
    }
}
