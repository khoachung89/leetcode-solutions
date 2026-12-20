public class Solution
{
    public bool HasGroupsSizeX(int[] deck)
    {
        var count = new Dictionary<int, int>();
        foreach (int card in deck) count[card] = count.GetValueOrDefault(card) + 1;
        int g = 0;
        foreach (int c in count.Values) g = Gcd(g, c); // a group size must divide every count
        return g >= 2;
    }

    private static int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
}
