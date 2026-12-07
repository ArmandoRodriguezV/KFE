import { useEffect, useState } from "react";
import type { Product } from "../../../domain/models/Product";
import { modules } from "../../../infrastructure/DI/DI";
import { useOrderUpdate } from "../../../infrastructure/contexts/OrderUpdateContext";

export default function HomeVM() {
    const [products, setProducts] = useState<Product[]>([]);
    const { refresh } = useOrderUpdate();

    useEffect(() => {
        console.log('updated') // No lo hace en el componente anterior
        loadProducts();
    }, [refresh]);

    const loadProducts = async () => {
        const data = await modules.product.getAllProductsUc.exec();
        setProducts(data.payload);
    }

    return { products }
}