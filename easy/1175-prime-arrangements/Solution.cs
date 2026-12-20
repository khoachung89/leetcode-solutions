public class Solution
{
    public int NumPrimeArrangements(int n)
    {
        const long MOD = 1_000_000_007;
        // Sieve of Eratosthenes to count the primes in 1..n.
        var composite = new bool[n + 1];
        int primes = 0;
        for (int i = 2; i <= n; i++)
        {
            if (composite[i]) continue;
            primes++;
            for (long j = (long)i * i; j <= n; j += i) composite[j] = true;
        }

        // Primes permute among the prime positions, the rest among the others.
        long ans = 1;
        for (int k = 2; k <= primes; k++) ans = ans * k % MOD;
        for (int k = 2; k <= n - primes; k++) ans = ans * k % MOD;
        return (int)ans;
    }
}
