# Component Diagram (diff)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diff — feat: add inventory reservation, drop order notifications (03363a5) vs feat: add example order-processing codebase and c4-diff skill (08da9df)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "[~] OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(inventoryService, "[+] InventoryService", "TS", "Reserves stock")
    Component(notificationService, "[-] NotificationService", "TS", "Sends confirmations")
  }

  Rel(orderController, orderService, "calls")
  Rel(orderService, orderRepository, "persists via")
  Rel(orderService, paymentGateway, "charges via")
  Rel(orderService, inventoryService, "reserves via")
  Rel(orderService, notificationService, "notifies via")

  UpdateElementStyle(inventoryService, $bgColor="#e6ffed", $borderColor="#22863a", $fontColor="#22863a")
  UpdateElementStyle(notificationService, $bgColor="#ffeef0", $borderColor="#cb2431", $fontColor="#cb2431")
  UpdateElementStyle(orderService, $bgColor="#fff5b1", $borderColor="#b08800", $fontColor="#735c0f")

  UpdateRelStyle(orderService, inventoryService, $lineColor="#22863a", $textColor="#22863a")
  UpdateRelStyle(orderService, notificationService, $lineColor="#cb2431", $textColor="#cb2431")
```

## Legend
🟢 added  🔴 removed  🟠 changed  ⚪ unchanged (context)

## Evidence
- 🟢 `InventoryService` — new component in `example/src/inventoryService.ts` (`reserve(order)`); wired into `OrderService` (`this.inventory.reserve(order)`).
- 🔴 `NotificationService` — deleted `example/src/notificationService.ts`; injection and `this.notifications.notify(order)` removed from `example/src/orderService.ts`.
- 🟠 `OrderService` — dependency set changed in `example/src/orderService.ts`: gained `InventoryService`, dropped `NotificationService` (retains `OrderRepository`, `PaymentGateway`).
- 🟢 `OrderService → InventoryService` — new `reserves via` edge (`this.inventory.reserve(order)`).
- 🔴 `OrderService → NotificationService` — removed `notifies via` edge.

## Summary
This change adds an `InventoryService` that `OrderService` now calls to reserve stock before charging payment, and removes the `NotificationService` that previously sent order confirmations. The only structurally changed component is `OrderService`, whose dependency set swapped notifications for inventory; `OrderController`, `PaymentGateway`, and `OrderRepository` are unchanged context.
