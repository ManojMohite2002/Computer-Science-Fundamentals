[Home](../../README.md) · [Study guide](../../GUIDE.md)

# Processes and threads

A process owns an address space. Threads in it share memory and can coordinate through locks. A ready thread needs CPU time. A blocked one waits for an event.

## Worked example

A worker waiting on disk yields the CPU. The completion event moves it to ready, then the scheduler can dispatch it.

## Try it

Does becoming ready guarantee immediate execution?

<details><summary>Solution and interview takeaway</summary>

No. Another ready task may run first.

</details>
