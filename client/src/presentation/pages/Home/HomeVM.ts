import { useEffect, useState } from "react";
import type { Product } from "../../../domain/models/Product";
import { modules } from "../../../infrastructure/DI/DI";

export default function HomeVM() {
    const [products, setProducts] = useState<Product[]>([]);
    const [bill, setBill] = useState<Product[]>([]);

    useEffect(() => {
        getAllProducts();
    }, []);

    const getAllProducts = async () => {
        const response = await modules.product.getAllProductsUc.exec();
        setProducts(response.payload);
    };

    const updateBill = (prod: Product) => {
        setBill(prev => {
            const exist = prev.some(item => item.id === prod.id);

            if (!exist) {
                return prod.amount! > 0 ? [...prev, prod] : prev;
            }

            return prev
                .map(item => item.id === prod.id ? prod : item)
                .filter(item => item.amount! > 0);
        });
    };

    return { products, bill, updateBill };
}