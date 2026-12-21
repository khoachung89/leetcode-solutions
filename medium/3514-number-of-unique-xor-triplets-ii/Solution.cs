public class Solution
{
    public int UniqueXorTriplets(int[] nums)
    {
        int[] vals = nums.Distinct().OrderBy(v => v).ToArray();
        int size = 1;
        while (size <= vals[^1]) size <<= 1; // every XOR fits below this power of two
        var pair = new bool[size];
        for (int i = 0; i < vals.Length; i++)
            for (int j = i; j < vals.Length; j++) pair[vals[i] ^ vals[j]] = true;
        var triple = new bool[size];
        for (int p = 0; p < size; p++)
            if (pair[p])
                foreach (int c in vals) triple[p ^ c] = true;
        return triple.Count(b => b);
    }
}
