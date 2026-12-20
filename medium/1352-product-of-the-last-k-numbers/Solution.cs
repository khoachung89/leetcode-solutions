public class ProductOfNumbers
{
    // Prefix products of the numbers added since the most recent zero; [0] = 1 is a sentinel.
    private List<long> prefix = new List<long> { 1 };

    public ProductOfNumbers() { }

    public void Add(int num)
    {
        if (num == 0) prefix = new List<long> { 1 };
        else prefix.Add(prefix[prefix.Count - 1] * num);
    }

    public int GetProduct(int k)
    {
        int len = prefix.Count;
        if (k >= len) return 0; // the window reaches back past a zero
        return (int)(prefix[len - 1] / prefix[len - 1 - k]);
    }
}
