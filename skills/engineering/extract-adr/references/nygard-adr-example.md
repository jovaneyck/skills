# 06/11/2025 - API using JSON v. gRPC

## Status

Accepted

## Context

We are designing an API for a new service that will be used by multiple clients. We have been considering two options for implementing the API: using JSON over HTTP or using gRPC.

JSON over HTTP is a widely-used approach for building APIs, and it is supported by many programming languages and frameworks. This approach is simple, lightweight, and easy to understand, making it a good choice for many projects. However, it can be less efficient than other options, especially when it comes to handling large amounts of data.

gRPC, on the other hand, is a newer technology that offers a more efficient way of building APIs. It uses binary serialization to transfer data, which can be faster and more compact than using JSON. gRPC also supports bidirectional streaming, making it a good choice for real-time applications.

## Decision

After considering the pros and cons of both options, we have decided to use gRPC for our API. Although JSON over HTTP is a simpler option, we believe that gRPC will provide a more efficient and scalable solution for our service. We also anticipate that our API will handle a large amount of data, and gRPC's binary serialization will be more efficient for this use case.

In addition, we believe that gRPC's support for bidirectional streaming will be beneficial for real-time applications that we may develop in the future.

## Alternatives

**JSON over HTTP**: Widely-used, simple approach supported by many languages and frameworks.
- *Rejected because*: Less efficient for large data volumes compared to binary serialization
- *Rejected because*: No native support for bidirectional streaming

## Consequences

**Positive consequences:**
- More efficient data transfer through binary serialization
- Support for bidirectional streaming enables real-time applications
- Better performance for high-volume data scenarios

**Negative consequences:**
- Requires gRPC-compatible libraries on client side, limiting client accessibility
- Higher learning curve for the team compared to JSON over HTTP
- Less human-readable wire format makes debugging harder
