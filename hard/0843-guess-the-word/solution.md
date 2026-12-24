# 843. Guess the Word

**Difficulty:** Hard · **Tags:** Array, Math, String, Minimax, Interactive, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/guess-the-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A secret word is hidden among a list of distinct words of equal length. The only tool is a `Master` object: `master.guess(word)` tells how many positions of `word` hold the same letter as the secret (or `-1` for a word outside the list). Find the secret by guessing it within a limited number of calls (`allowedGuesses`). The function returns nothing; the judge only checks that the secret was guessed in time.

LeetCode calls the API object `Master`; this repo provides it in `tools/` in every language.

## Idea

Each reply is a filter. If the probe `p` gets the reply `m`, the secret is one of the words that share exactly `m` positions with `p`, and every other candidate can be dropped. The question is which probe to use so that the list shrinks fast **whatever** the reply is.

Group the remaining candidates by the reply each would produce for a probe `w` (0 to 6 matching positions). If the secret is in the biggest group, that is how many candidates survive. The **minimax** choice is the probe whose biggest group is smallest: it guarantees the best worst case for this turn.

Two details make the strategy stronger:

- With random words most pairs match in 0 positions, so a naive probe (for example the first candidate) often gets a "0" reply that keeps about 80% of the list. Minimax avoids probes with a huge 0-group.
- The probe does not have to be a candidate. While more than two candidates remain, any word of the list may be used as a probe if it splits the candidates better. On a tie a candidate is preferred, because it might be the secret and end the game at once. With two or fewer candidates the solution just guesses them.

The choice is deterministic (first best word in list order), so a run is reproducible. On random lists of 100 words this needs at most about 10 guesses.

## Steps

1. `candidates = words`.
2. Choose the probe from all words (or from the candidates when at most two remain): for each word count the candidates per reply value, take the largest count, and keep the word with the smallest one, preferring a candidate on ties.
3. Call `master.guess(probe)`; stop if the reply equals the word length.
4. Keep only candidates other than the probe that match it in exactly the reply's number of positions, and repeat.

## Complexity

- **Time:** O(g · n · c · L) where `g` is the number of guesses (at most `allowedGuesses`), `n` the list size, `c` the candidates left and `L` the word length; O(g · n² · L) in the worst case.
- **Space:** O(n) for the candidate list.
