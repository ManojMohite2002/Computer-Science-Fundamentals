[Home](../../README.md) · [Study guide](../../GUIDE.md)

# Deadlock and ordering

Deadlock can arise with mutual exclusion, hold-and-wait, no preemption and circular wait.

## Worked example

Worker A holds stock and needs billing. Worker B holds billing and needs stock. Each waits indefinitely.

## Try it

How could a shared rule avoid this cycle?

<details><summary>Solution and interview takeaway</summary>

Acquire both resources in a consistent order. A timeout alone needs safe rollback and retry.

</details>
