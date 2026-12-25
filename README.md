![Computer Science Fundamentals · Manoj Mohite](assets/banner.svg)

<div align="center">

**12 modules** &nbsp; / &nbsp; **3 interactive labs** &nbsp; / &nbsp; **2 case studies**

[Run the labs](labs/README.md) · [Test cases](case-studies/quantity/test-cases.csv) · [Interview practice](interview-preparation/README.md) · [Roadmap](ROADMAP.md)

</div>

## A customer clicks Submit twice. How many orders should exist?

Follow a fictional order from the browser to a worker queue. Each lesson explores one decision, gives you a scenario and hides the answer until you are ready.

```mermaid
flowchart LR
 A[Order form] --> B[HTTP request]
 B --> C{Valid quantity?}
 C -->|No| D[Explain the boundary]
 C -->|Yes| E[Order service]
 E --> F[(Orders and stock)]
 F --> G[Dispatch queue]
 G --> H[Worker]
```

Start with the [duplicate order case](case-studies/retries/README.md) or [reproduce an off-by-one bug](case-studies/quantity/README.md).

## Try it in your browser

Download and extract the repository, then open **index.html**. No installation or server is needed for the labs.

| Experiment | Try this |
| --- | --- |
| CPU scheduling | Compare the mean wait for jobs of 8, 4 and 2 milliseconds |
| Binary search | Trace the lookup for order 108, then try a missing ID |
| Boundary testing | Check quantity 10 before and after a one-character fix |

## Learning path

### Machines and data

- [**01 · Computer fundamentals**](modules/01-computer-fundamentals/README.md) — Where does an order live before it is saved?
- [**02 · Operating systems**](modules/02-operating-systems/README.md) — How does the CPU decide which job runs next?
- [**03 · Database management**](modules/03-dbms/README.md) — What prevents an order line from losing its parent?
- [**04 · Computer networks**](modules/04-networks/README.md) — What does a request timeout tell the client?

### Building and delivering software

- [**05 · Data structures**](modules/05-data-structures/README.md) — Which collection should hold pending jobs?
- [**06 · Algorithms**](modules/06-algorithms/README.md) — Why must a binary search use sorted keys?
- [**07 · Software engineering**](modules/07-software-engineering/README.md) — Where should quantity validation live?
- [**08 · Software development life cycle**](modules/08-sdlc/README.md) — How does a requirement become a release?

### Quality and reliability

- [**09 · Agile and Scrum**](modules/09-agile-scrum/README.md) — How small can a useful increment be?
- [**10 · Software testing**](modules/10-software-testing/README.md) — Which inputs expose the wrong comparison?
- [**11 · System design**](modules/11-system-design/README.md) — How can two workers avoid selling the last item twice?
- [**12 · Version control**](modules/12-version-control/README.md) — How can a team ship a small, reviewable fix?

## Developer notes

[Lab source](assets/labs.js) · [Browser checks](tests/labs.spec.js) · [Glossary](resources/glossary.md) · [Contribution guide](CONTRIBUTING.md)

These are original teaching examples with fictional data. The order system is a design exercise. The three interactive experiments run locally.
