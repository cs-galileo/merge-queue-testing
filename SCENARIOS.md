# Merge queue experiment

A small project for trying GitHub's native merge queue on `main`.

## Setup

- CI (`.github/workflows/ci.yml`) has one job, `test`. It runs on `pull_request`, `merge_group` and pushes to `main`.
- Queue builds sleep for 60 seconds so there is time to stack PRs behind each other.
- The `main merge queue` ruleset requires a PR, the `test` check and the merge queue:
  squash merges, up to 5 concurrent builds, groups of 1 to 5 PRs, `ALLGREEN`, 10 minute check timeout.

## Running a scenario

1. Wait for `test` to pass on the PRs.
2. Click **Merge when ready** on each PR, in the order given and within about a minute.
3. Watch the [queue](https://github.com/cs-galileo/merge-queue-testing/queue/main) and the
   [queue builds](https://github.com/cs-galileo/merge-queue-testing/actions?query=event%3Amerge_group).
   Each build's "Show what is being tested" step lists the PRs included in it.

Run scenario 3 last: if the flaky test merges, `main` itself becomes flaky.

## 1. Semantic conflict

| Order | Branch | Change |
|---|---|---|
| 1 | `s1-rename-add` | Renames `add()` to `sum()` and updates every caller |
| 2 | `s1-use-add` | Adds `average()`, which calls `add()` |

Both pass PR CI, and git sees no conflict. Expected: the first merges. The second is tested on top
of it, fails because `add` no longer exists, and is removed from the queue. `main` stays green.

## 2. Failing PR in the middle

| Order | Branch | Change |
|---|---|---|
| 1 | `s2-a-subtract` | Adds `subtract()` |
| 2 | `s2-b-broken` | Adds a test that fails only on `merge_group` |
| 3 | `s2-c-power` | Adds `power()` |

The middle PR has to pass PR CI, because GitHub won't queue a PR whose required check failed.
Expected: A merges, B is removed, and C is rebuilt without B and merges.

## 3. Flaky test

`s3-flaky` adds a test that fails about half the time. Expected: it may need re-runs to pass PR CI,
and then has the same odds in the queue. Each queue failure removes the PR, and it has to be queued again.

## 4. Textual conflict

| Order | Branch | Change |
|---|---|---|
| 1 | `s4-greeting-hi` | Changes the greeting to `"hi"` |
| 2 | `s4-greeting-hey` | Changes the same line to `"hey"` |

Expected: the first merges. The second can't be combined with it, so it doesn't merge until
the conflict is resolved and it is queued again.
