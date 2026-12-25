[Learning index](../../README.md) / Module 12

# Version control

## How can a team ship a small, reviewable fix?

A branch gives a change its own history. A focused commit can include a failing regression case and the fix that makes it pass. A pull request lets another developer inspect the diff and check the automated results.

### Order desk scenario

A proposed change fixes the upper bound but also reformats 40 unrelated files.

**What should remain in the fix?**

<details>
<summary>Check your reasoning</summary>

Keep the relevant condition, the regression test and any required documentation. Separate formatting to keep review and rollback focused.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← System design](../11-system-design/README.md) · [All topics](../../README.md)
