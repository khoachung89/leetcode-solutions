public class Solution
{
    public string GetHint(string secret, string guess)
    {
        int bulls = 0, cows = 0;
        // balance[d] > 0: secret has unmatched d's; < 0: guess has unmatched d's.
        var balance = new int[10];
        for (int i = 0; i < secret.Length; i++)
        {
            if (secret[i] == guess[i])
            {
                bulls++;
                continue;
            }
            int a = secret[i] - '0', b = guess[i] - '0';
            if (balance[a] < 0) cows++; // guess offered this digit earlier
            if (balance[b] > 0) cows++; // secret offered this digit earlier
            balance[a]++;
            balance[b]--;
        }
        return $"{bulls}A{cows}B";
    }
}
