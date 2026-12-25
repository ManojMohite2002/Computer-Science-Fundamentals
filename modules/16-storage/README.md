[Home](../../README.md) · [Study guide](../../GUIDE.md)

# File systems

Directories map names to file metadata. Buffering can separate the time a program writes from durable storage.

## Worked example

A report writer creates a temporary file on the same volume and replaces the destination after finishing.

## Try it

What does the replacement protect against?

<details><summary>Solution and interview takeaway</summary>

Readers can avoid a partially written report. Crash durability may also require explicit synchronization.

</details>
