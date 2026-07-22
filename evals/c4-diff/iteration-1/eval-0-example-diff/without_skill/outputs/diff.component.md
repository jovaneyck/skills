# Diff — Order Processing (`08da9df` → `03363a5`)

Legend: 🟩 added · 🟥 removed · 🟨 changed · unstyled = unchanged.

```mermaid
C4Component
    title Component Diagram — Order Processing (diff, 08da9df → 03363a5)

    Component(controller, "OrderController", "TypeScript class", "Handles incoming order requests")
    Component(service, "OrderService [CHANGED]", "TypeScript class", "Reorders flow: reserve → charge → save; notify removed")
    Component(repository, "OrderRepository", "TypeScript class", "In-memory persistence of orders")
    Component(payment, "PaymentGateway", "TypeScript class", "Charges the order")
    Component(inventory, "InventoryService [ADDED]", "TypeScript class", "Reserves inventory for the order")
    Component(notification, "NotificationService [REMOVED]", "TypeScript class", "Notified that an order was confirmed")

    Rel(controller, service, "places order via", "placeOrder(order)")
    Rel(service, inventory, "reserves [ADDED]", "reserve(order)")
    Rel(service, payment, "charges", "charge(order)")
    Rel(service, repository, "saves", "save(order)")
    Rel(service, notification, "notifies [REMOVED]", "notify(order)")

    UpdateElementStyle(service, $fontColor="black", $bgColor="#FFF3B0", $borderColor="#E0B000")
    UpdateElementStyle(inventory, $fontColor="black", $bgColor="#C6F6D5", $borderColor="#2F855A")
    UpdateElementStyle(notification, $fontColor="black", $bgColor="#FED7D7", $borderColor="#C53030")

    UpdateRelStyle(service, inventory, $textColor="#2F855A", $lineColor="#2F855A")
    UpdateRelStyle(service, notification, $textColor="#C53030", $lineColor="#C53030")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

## Change summary

### Nodes
- 🟩 **Added** — `InventoryService` (new file `example/src/inventoryService.ts`).
- 🟥 **Removed** — `NotificationService` (deleted `example/src/notificationService.ts`).
- 🟨 **Changed** — `OrderService`: swapped the `NotificationService` dependency for
  `InventoryService`; flow changed from *charge → save → notify* to
  *reserve → charge → save*.
- Unchanged — `OrderController`, `OrderRepository`, `PaymentGateway`.

### Edges
- 🟩 **Added** — `OrderService → InventoryService` (`reserve(order)`), evaluated first and
  short-circuits placement when reservation fails.
- 🟥 **Removed** — `OrderService → NotificationService` (`notify(order)`).
- Unchanged — `OrderController → OrderService`, `OrderService → PaymentGateway`,
  `OrderService → OrderRepository`.
