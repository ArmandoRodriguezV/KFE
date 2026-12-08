import { useEffect, useState } from "react";
import type { Product } from "../../../domain/models/product/Product";
import { modules } from "../../../infrastructure/DI/DI";
import { useForm } from "react-hook-form";
import { useOrderUpdate } from "../../../infrastructure/contexts/OrderUpdateContext";

export default function ProductsViewVM() {
    const { refresh } = useOrderUpdate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        getProducts();
    }, [refresh]);

    const getProducts = async () => {
        const data = await modules.product.getAllProductsUc.exec();
        setProducts(data.payload);
    }

    const addNewProduct = async (fdt: any) => {
        const data = await modules.product.addNewProductUc.exec(
            fdt.name, fdt.category, Number(fdt.price)
        );
        console.log(data);
        await getProducts();
    }

    return { products, register, handleSubmit, errors, addNewProduct }
}