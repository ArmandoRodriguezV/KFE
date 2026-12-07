import './ProductCard.css';
import { useState } from 'react';
import type { Product } from '../../../../domain/models/Product';
import { BiPlus } from 'react-icons/bi';
import ProductCardMV from './ProductCardMV';

interface IProductCard {
    product: Product;
}

export default function ProductCard(props: IProductCard) {
    const { addProduct } = ProductCardMV(props.product.id!);
    const [isMouseOver, setMouseOver] = useState<boolean>(false);

    return (
        <div className='ProductCard'
            onMouseEnter={() => setMouseOver(true)}
            onMouseLeave={() => setMouseOver(false)}
        >
            {isMouseOver && <button
                onClick={() => addProduct()}
                className='btn'>
                <BiPlus />
            </button>}
            <p className='name'>{props.product.name}</p>
            <p className='category'>{props.product.category}</p>
            <p className='price'>${Number(props.product.price).toFixed(2)}</p>
        </div>
    );
}