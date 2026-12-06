import './ProductCard.css';
import { useState } from 'react';
import type { Product } from '../../../domain/models/Product';
import { BiPlus, BiMinus } from "react-icons/bi";

interface IProductCard {
    product: Product;
    registerProduct: (product: Product) => void;
}

export default function ProductCard(props: IProductCard) {
    const [count, setCount] = useState(0);

    const add = () => {
        setCount(prev => prev + 1);
        const product: Product = {
            id: props.product.id,
            amount: count + 1,
            name: props.product.name,
            price: props.product.price
        }
        props.registerProduct(product);
    };

    const sub = () => {
        if (count <= 0) return;
        setCount(prev => prev - 1);
        const product: Product = {
            id: props.product.id,
            amount: count - 1,
            name: props.product.name,
            price: props.product.price
        }
        props.registerProduct(product);
    };

    return (
        <div className={`ProductCard ${count > 0 && "active"}`}>
            <div className='p-info'>
                <p className='name'>{props.product.name}</p>
                <p className='price'>${Number(props.product.price).toFixed(2)}</p>
            </div>
            <div className='actions'>
                <button onClick={sub}><BiMinus /></button>
                <p>{count}</p>
                <button onClick={add}><BiPlus /></button>
            </div>
        </div>
    );
}