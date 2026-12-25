[Learning index](../../README.md) / Module 02

# Operating systems

## How does the CPU decide which job runs next?

A scheduler chooses among ready tasks. In this simplified single-CPU model, all jobs arrive together and run without interruption. Waiting time is the time before a job starts. Turnaround time includes execution too.

### Order desk scenario

A report takes 8 ms, a stock check 4 ms and a receipt 2 ms. In that order the waits are 0, 8 and 12. Shortest first produces waits of 0, 2 and 6.

**Does the faster average change the finish time?**

<details>
<summary>Check your reasoning</summary>

No. Both schedules consume 14 ms if switching is free. Compare the two policies in the scheduling lab.

</details>

[Open the lab instructions](../../labs/README.md)

---

[← Computer fundamentals](../01-computer-fundamentals/README.md) · [All topics](../../README.md) · [Database management →](../03-dbms/README.md)
