import { useEffect, useState } from "react";
import type { Product } from "../../../domain/models/Product";
import { modules } from "../../../infrastructure/DI/DI";

export default function HomeVM() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const load = async () => {
            const data = await modules.product.getAllProductsUc.exec();
            setProducts(data.payload);
        }

        load();
    }, []);

    return { products }
}