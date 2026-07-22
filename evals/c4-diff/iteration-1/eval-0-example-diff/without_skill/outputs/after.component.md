# After — Order Processing (commit `03363a5`)

```mermaid
C4Component
    title Component Diagram — Order Processing (after, 03363a5)

    Component(controller, "OrderController", "TypeScript class", "Handles incoming order requests and maps results to HTTP status codes")
    Component(service, "OrderService", "TypeScript class", "Orchestrates placing an order: reserve, charge, save")
    Component(repository, "OrderRepository", "TypeScript class", "In-memory persistence of orders")
    Component(payment, "PaymentGateway", "TypeScript class", "Charges the order")
    Component(inventory, "InventoryService", "TypeScript class", "Reserves inventory for the order")

    Rel(controller, service, "places order via", "placeOrder(order)")
    Rel(service, inventory, "reserves", "reserve(order)")
    Rel(service, payment, "charges", "charge(order)")
    Rel(service, repository, "saves", "save(order)")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

## Notes

- `OrderService.placeOrder` now first reserves via `InventoryService`; on success it charges
  via `PaymentGateway` and then saves via `OrderRepository`.
- Notification of the customer was dropped; `NotificationService` no longer exists.
- `Order` remains a shared data model (interface); omitted from the component view.
