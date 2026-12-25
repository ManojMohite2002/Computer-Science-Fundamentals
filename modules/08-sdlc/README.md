[Learning index](../../README.md) / Module 08

# Software development life cycle

## How does a requirement become a release?

Start with the user outcome, record acceptance criteria, design the change, implement it, verify it and monitor it after release. These activities recur as feedback arrives. A prototype can expose unclear behavior before detailed implementation.

### Order desk scenario

A business owner asks to increase the maximum order quantity from 10 to 20. The database accepts it but the importer still rejects 11.

**What should a release checklist include?**

<details>
<summary>Check your reasoning</summary>

Update the shared rule, UI, importer, help text and tests. Recheck 10 and 11, then 19, 20 and 21. Plan how existing larger orders will be handled if the change is rolled back.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Software engineering](../07-software-engineering/README.md) · [All topics](../../README.md) · [Agile and Scrum →](../09-agile-scrum/README.md)
