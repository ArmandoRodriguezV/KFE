import type { Category } from "../../../../domain/models/product/Product";
import { useOrderUpdate } from "../../../../infrastructure/contexts/OrderUpdateContext";
import { modules } from "../../../../infrastructure/DI/DI"
import { getCurrentId } from "../../../../infrastructure/store/CurrentOrder";

export default function ProductCardMV(product_id: number) {
    const { update, order } = useOrderUpdate();

    const addProduct = async () => {
        const current_order = getCurrentId();
        if (current_order <= 0 || order?.state == 'paid') return;
        await modules.order.addOrderDetailUc.exec(current_order, product_id, 1);
        update();
    }

    const updateComponent = async (name: string, category: Category, price: number) => {
        await modules.product.updateProductUc.exec(product_id, name, category, price);
        update();
    }

    return { addProduct, updateComponent };
}