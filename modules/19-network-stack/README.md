[Home](../../README.md) · [Study guide](../../GUIDE.md)

# OSI and TCP/IP

OSI layers from bottom to top are physical, data link, network, transport, session, presentation and application. TCP/IP groups these responsibilities differently.

## Worked example

In an HTTP/1.1 example, DNS resolves the host, TCP carries a byte stream and TLS protects HTTPS traffic. A REST resource is an application concept.

## Try it

Does an HTTP 404 mean DNS failed?

<details><summary>Solution and interview takeaway</summary>

No. An HTTP response arrived. Inspect the resource path.

</details>
