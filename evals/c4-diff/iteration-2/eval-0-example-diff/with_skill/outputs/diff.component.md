# Component Diagram (diff)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diff — feat: add inventory reservation, drop order notifications (03363a5) vs feat: add example order-processing codebase (08da9df)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "[~] OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(inventoryService, "[+] InventoryService", "TS", "Reserves stock")
    Component(notificationService, "[-] NotificationService", "TS", "Sends order notifications")
  }

  Rel(orderController, orderService, "calls", "placeOrder(order)")
  Rel(orderService, inventoryService, "reserves via", "reserve(order)")
  Rel(orderService, paymentGateway, "charges via", "charge(order)")
  Rel(orderService, orderRepository, "persists via", "save(order)")
  Rel(orderService, notificationService, "notifies via", "notify(order)")

  UpdateElementStyle(inventoryService, $bgColor="#e6ffed", $borderColor="#22863a", $fontColor="#22863a")
  UpdateElementStyle(notificationService, $bgColor="#ffeef0", $borderColor="#cb2431", $fontColor="#cb2431")
  UpdateElementStyle(orderService, $bgColor="#fff5b1", $borderColor="#b08800", $fontColor="#735c0f")

  UpdateRelStyle(orderService, inventoryService, $lineColor="#22863a", $textColor="#22863a")
  UpdateRelStyle(orderService, notificationService, $lineColor="#cb2431", $textColor="#cb2431")
```

## Legend
🟢 added  🔴 removed  🟠 changed  ⚪ unchanged (context)

## Evidence
- 🟢 `InventoryService` — new component in `example/src/inventoryService.ts` (`reserve(order)`); wired in `example/src/orderService.ts` (`this.inventory.reserve(order)`).
- 🔴 `NotificationService` — deleted `example/src/notificationService.ts`; removed field/usage from `example/src/orderService.ts` (`this.notifications.notify(order)`).
- 🟠 `OrderService` — dependency set changed (gained `InventoryService`, dropped `NotificationService`) in `example/src/orderService.ts`.
- 🟢 edge `OrderService → InventoryService` — new `reserves via reserve(order)` call.
- 🔴 edge `OrderService → NotificationService` — removed `notifies via notify(order)` call.
- ⚪ `OrderController`, `OrderRepository`, `PaymentGateway` and their edges unchanged (context).

## Summary
**New:** `InventoryService`, reserving stock before payment. **Gone:** `NotificationService` and the post-save notification. **Changed relationships:** `OrderService` swapped its outbound edge to `NotificationService` for a new edge to `InventoryService`; its `OrderRepository` and `PaymentGateway` dependencies are untouched. The reservation-before-charge ordering is a sequence detail the component diagram intentionally does not depict.
