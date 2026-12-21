public class Solution
{
    public long CountOfSubstrings(string word, int k)
    {
        // exactly k consonants = (at least k) - (at least k + 1)
        return (long)(AtLeast(word, k) - AtLeast(word, k + 1));
    }

    private static int Vowel(char c) => c switch { 'a' => 0, 'e' => 1, 'i' => 2, 'o' => 3, 'u' => 4, _ => -1 };

    // Substrings holding all five vowels and at least k consonants.
    private static long AtLeast(string word, int k)
    {
        var cnt = new int[5];
        int distinct = 0, consonants = 0, left = 0;
        long total = 0;
        foreach (char ch in word)
        {
            int v = Vowel(ch);
            if (v >= 0) { if (cnt[v]++ == 0) distinct++; } else consonants++;
            // Shrink while the window is still valid; every start before left then works.
            while (distinct == 5 && consonants >= k)
            {
                int u = Vowel(word[left]);
                if (u >= 0) { if (--cnt[u] == 0) distinct--; } else consonants--;
                left++;
            }
            total += left;
        }
        return total;
    }
}
