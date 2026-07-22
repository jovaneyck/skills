# Before — Order Processing (commit `08da9df`)

```mermaid
C4Component
    title Component Diagram — Order Processing (before, 08da9df)

    Component(controller, "OrderController", "TypeScript class", "Handles incoming order requests and maps results to HTTP status codes")
    Component(service, "OrderService", "TypeScript class", "Orchestrates placing an order: charge, save, notify")
    Component(repository, "OrderRepository", "TypeScript class", "In-memory persistence of orders")
    Component(payment, "PaymentGateway", "TypeScript class", "Charges the order")
    Component(notification, "NotificationService", "TypeScript class", "Notifies that an order was confirmed")

    Rel(controller, service, "places order via", "placeOrder(order)")
    Rel(service, payment, "charges", "charge(order)")
    Rel(service, repository, "saves", "save(order)")
    Rel(service, notification, "notifies", "notify(order)")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

## Notes

- `OrderService.placeOrder` first charges via `PaymentGateway`; on success it saves via
  `OrderRepository` and then notifies via `NotificationService`.
- `Order` is a shared data model (interface) consumed by all components; omitted from the
  component view as it is a DTO rather than a component.
