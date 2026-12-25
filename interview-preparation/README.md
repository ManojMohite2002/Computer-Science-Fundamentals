# Interview practice

[Home](../README.md) · Give a short answer and name one assumption before opening the explanation.

### Computer fundamentals

A cashier types 8, closes the tab, then reopens it. The form has no draft storage and the cashier never submitted it.

Should the order be in the database?

<details><summary>Compare your answer</summary>

No. The value was local input. A draft feature needs an explicit storage step.

[Review the concept](../modules/01-computer-fundamentals/README.md)

</details>

### Operating systems

A report takes 8 ms, a stock check 4 ms and a receipt 2 ms. In that order the waits are 0, 8 and 12. Shortest first produces waits of 0, 2 and 6.

Does the faster average change the finish time?

<details><summary>Compare your answer</summary>

No. Both schedules consume 14 ms if switching is free. Compare the two policies in the scheduling lab.

[Review the concept](../modules/02-operating-systems/README.md)

</details>

### Database management

An order has two products and two payments. Joining both child tables directly to the order can produce four rows.

How can a report avoid duplicating the amount paid?

<details><summary>Compare your answer</summary>

Group each child table by order ID first. Join those two summaries to the order.

[Review the concept](../modules/03-dbms/README.md)

</details>

### Computer networks

The order service saves order 108. The browser times out before it gets a confirmation.

Should the retry use a new order reference?

<details><summary>Compare your answer</summary>

Reuse the same request identifier with a service that enforces uniqueness and checks the payload. A fresh identifier could create a duplicate.

[Review the concept](../modules/04-networks/README.md)

</details>

### Data structures

Jobs A, B and C enter the queue. A worker removes one and then adds D.

What remains, and what would a stack have removed?

<details><summary>Compare your answer</summary>

The queue contains B, C, D. A stack would have removed C. A queue alone does not guarantee that multiple workers finish in order.

[Review the concept](../modules/05-data-structures/README.md)

</details>

### Algorithms

For IDs 101, 103, 108, 112, 115, 120, 125 the first midpoint is 112. Looking for 108 leaves the first three IDs.

Which IDs are inspected next?

<details><summary>Compare your answer</summary>

103, then 108. Try a missing ID such as 124 in the search lab and watch the interval close.

[Review the concept](../modules/06-algorithms/README.md)

</details>

### Software engineering

A web form allows quantities 1 through 10. A CSV importer also calls the service but skips the web form.

Where should you test a quantity of 11?

<details><summary>Compare your answer</summary>

At the service boundary for every entry path, with a separate UI test for the feedback shown to a user.

[Review the concept](../modules/07-software-engineering/README.md)

</details>

### Software development life cycle

A business owner asks to increase the maximum order quantity from 10 to 20. The database accepts it but the importer still rejects 11.

What should a release checklist include?

<details><summary>Compare your answer</summary>

Update the shared rule, UI, importer, help text and tests. Recheck 10 and 11, then 19, 20 and 21. Plan how existing larger orders will be handled if the change is rolled back.

[Review the concept](../modules/08-sdlc/README.md)

</details>

### Agile and Scrum

A team wants to reduce duplicate orders. It can build a dashboard or make one order endpoint safely handle a repeated request.

Which option directly changes the outcome?

<details><summary>Compare your answer</summary>

Handling repeats prevents duplicates on that path. Demonstrate two identical submissions producing one saved order. A dashboard helps measure the outcome.

[Review the concept](../modules/09-agile-scrum/README.md)

</details>

### Software testing

The implementation checks q < 10. A tester tries 5 and 12 and both outputs match the requirement.

Which valid input still fails?

<details><summary>Compare your answer</summary>

10. Retest that defect after the fix, then run regression checks on the remaining boundaries and the fractional case.

[Review the concept](../modules/10-software-testing/README.md)

</details>

### System design

Two orders each request the last unit. Both clients have seen stock equal to one.

What should the second worker do if its conditional update affects zero rows?

<details><summary>Compare your answer</summary>

Stop and report that stock is unavailable. Do not confirm an order without a reservation. Treat a retry of an existing order separately.

[Review the concept](../modules/11-system-design/README.md)

</details>

### Version control

A proposed change fixes the upper bound but also reformats 40 unrelated files.

What should remain in the fix?

<details><summary>Compare your answer</summary>

Keep the relevant condition, the regression test and any required documentation. Separate formatting to keep review and rollback focused.

[Review the concept](../modules/12-version-control/README.md)

</details>