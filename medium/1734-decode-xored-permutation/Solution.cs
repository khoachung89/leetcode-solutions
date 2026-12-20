public class Solution
{
    public int[] Decode(int[] encoded)
    {
        int n = encoded.Length + 1; // always odd
        int total = 0;
        for (int v = 1; v <= n; v++) total ^= v; // perm[0] ^ ... ^ perm[n-1]
        int rest = 0;
        for (int i = 1; i < n - 1; i += 2) rest ^= encoded[i]; // perm[1] ^ ... ^ perm[n-1]
        var perm = new int[n];
        perm[0] = total ^ rest;
        for (int i = 0; i < encoded.Length; i++) perm[i + 1] = perm[i] ^ encoded[i];
        return perm;
    }
}
