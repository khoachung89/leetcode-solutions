using System.Text;

public class Encrypter
{
    private readonly Dictionary<char, string> code = new Dictionary<char, string>();
    private readonly Dictionary<string, int> counts = new Dictionary<string, int>();

    public Encrypter(char[] keys, string[] values, string[] dictionary)
    {
        for (int i = 0; i < keys.Length; i++) code[keys[i]] = values[i];
        // decrypting = counting dictionary words whose encryption is word2, so encrypt them all once
        foreach (var word in dictionary)
        {
            var enc = Encrypt(word);
            if (enc.Length > 0) counts[enc] = counts.GetValueOrDefault(enc) + 1;
        }
    }

    public string Encrypt(string word1)
    {
        var sb = new StringBuilder();
        foreach (var ch in word1)
        {
            if (!code.TryGetValue(ch, out var v)) return "";
            sb.Append(v);
        }
        return sb.ToString();
    }

    public int Decrypt(string word2) => counts.GetValueOrDefault(word2);
}
