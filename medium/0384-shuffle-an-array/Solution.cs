public class Solution
{
    private readonly int[] original;

    public Solution(int[] nums)
    {
        original = (int[])nums.Clone();
    }

    public int[] Reset() => (int[])original.Clone();

    public int[] Shuffle()
    {
        // Fisher-Yates: fill positions from the end, each with a uniform pick among the items not placed yet.
        var a = (int[])original.Clone();
        for (int i = a.Length - 1; i > 0; i--)
        {
            int j = Random.Shared.Next(i + 1); // 0..i inclusive; i itself means "stay"
            (a[i], a[j]) = (a[j], a[i]);
        }
        return a;
    }
}
