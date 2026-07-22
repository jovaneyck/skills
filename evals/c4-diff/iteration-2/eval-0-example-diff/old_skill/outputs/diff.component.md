# Component Diagram (diff)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diff — 03363a5 (add inventory reservation, drop notifications) vs 08da9df (example codebase)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "[~] OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(inventoryService, "[+] InventoryService", "TS", "Reserves stock")
    Component(notificationService, "[-] NotificationService", "TS", "Sends order confirmations")
  }

  Rel(orderController, orderService, "calls", "placeOrder")
  Rel(orderService, inventoryService, "reserves via", "reserve")
  Rel(orderService, paymentGateway, "charges via", "charge")
  Rel(orderService, orderRepository, "persists via", "save")
  Rel(orderService, notificationService, "notifies via", "notify")

  UpdateElementStyle(inventoryService, $bgColor="#e6ffed", $borderColor="#22863a", $fontColor="#22863a")
  UpdateElementStyle(notificationService, $bgColor="#ffeef0", $borderColor="#cb2431", $fontColor="#cb2431")
  UpdateElementStyle(orderService, $bgColor="#fff5b1", $borderColor="#b08800", $fontColor="#735c0f")

  UpdateRelStyle(orderService, inventoryService, $lineColor="#22863a", $textColor="#22863a")
  UpdateRelStyle(orderService, notificationService, $lineColor="#cb2431", $textColor="#cb2431")
```

## Legend
🟢 added  🔴 removed  🟠 changed  ⚪ unchanged (context)

## Evidence
- 🟢 `InventoryService` — new component in `example/src/inventoryService.ts` (`A`); wired into `example/src/orderService.ts` (`this.inventory.reserve(order)`).
- 🟢 edge `OrderService → InventoryService` — new `reserve` call added at the start of `placeOrder`.
- 🔴 `NotificationService` — deleted `example/src/notificationService.ts` (`D`); import, field, and usage removed from `example/src/orderService.ts`.
- 🔴 edge `OrderService → NotificationService` — `notifications.notify(order)` removed from `placeOrder`.
- 🟠 `OrderService` — `example/src/orderService.ts` (`M`); dependency set changed (gained `InventoryService`, dropped `NotificationService`); identity/responsibility unchanged.

The `Order` interface (`example/src/order.ts`) is a data/DTO type and is excluded from the component view.

## Summary
The change replaces the post-payment notification step with a pre-payment inventory reservation. A new `InventoryService` component appears and `OrderService` now depends on it; `NotificationService` and its `notify` relationship are removed. `OrderService` is the only retained component whose relationships changed — everything else (`OrderController`, `OrderRepository`, `PaymentGateway`) is unchanged context.
