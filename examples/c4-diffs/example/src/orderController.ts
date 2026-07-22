import { Order } from "./order";
import { OrderService } from "./orderService";

export class OrderController {
    constructor(private readonly service: OrderService) { }

    handle(order: Order): number {
        return this.service.placeOrder(order) ? 200 : 402;
    }
}
