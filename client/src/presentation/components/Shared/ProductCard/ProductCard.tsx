import './ProductCard.css';
import { useState } from 'react';
import type { Category, Product } from '../../../../domain/models/product/Product';
import { BiPlus, BiPencil, BiUpload } from 'react-icons/bi';
import ProductCardMV from './ProductCardMV';

interface IProductCard {
    product: Product;
    isEditable?: boolean;
}

export default function ProductCard(props: IProductCard) {
    const { addProduct, updateComponent } = ProductCardMV(props.product.id!);
    const [isMouseOver, setMouseOver] = useState<boolean>(false);
    const [isEditableComp, setEditableComp] = useState<boolean>(false);

    const [name, setName] = useState<string>(props.product.name!);
    const [category, setCategory] = useState<Category>(props.product.category!);
    const [price, setPrice] = useState<number>(props.product.price!);

    const update = async () => {
        await updateComponent(name, category, price);
        setEditableComp(false);
    }

    return (
        <div className='ProductCard'
            onMouseEnter={() => setMouseOver(true)}
            onMouseLeave={() => setMouseOver(false)}
        >
            {
                isMouseOver && !props.isEditable && <button
                    onClick={() => addProduct()}
                    className='btn'>
                    <BiPlus />
                </button>
            }

            {
                isMouseOver && props.isEditable && <button
                    onClick={() => setEditableComp(!isEditableComp)}
                    className='btn'>
                    <BiPencil />
                </button>
            }
            {
                isMouseOver && props.isEditable && isEditableComp && <button
                    onClick={update}
                    className='btn modify'>
                    <BiUpload />
                </button>
            }
            {isEditableComp ?
                <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value) }}
                />
                :
                <p className='name'>{props.product.name}</p>
            }
            {
                isEditableComp ?
                    <select
                        value={category}
                        onChange={(e) => { setCategory(e.target.value as Category) }}
                    >
                        <option value="food">Comida</option>
                        <option value="drink">Bebida</option>
                        <option value="dessert">Postre</option>
                        <option value="bakery">Panadería</option>
                        <option value="snack">Snack</option>
                        <option value="complement">Complemento</option>
                    </select>
                    :
                    <p className='category'>{props.product.category}</p>
            }
            {isEditableComp ?
                <input
                    type="number"
                    className='price'
                    value={price}
                    onChange={(e) => { setPrice(Number(e.target.value)) }}
                />
                :
                <p className='price'>${Number(props.product.price).toFixed(2)}</p>
            }
        </div>
    );
}