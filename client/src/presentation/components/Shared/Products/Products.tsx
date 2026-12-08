import './Products.css';
import type { Category, Product } from '../../../../domain/models/product/Product';
import ProductCard from '../ProductCard/ProductCard';
import ToggleBtn from '../../UI/ToggleBtn/ToggleBtn';
import { useState } from 'react';

interface IProducts {
    products: Product[];
    isEditable?: boolean;
}

export default function Products(props: IProducts) {
    const [categories, setCategories] = useState<Category[]>([]);

    const toggleCategory = (category: Category) => {
        setCategories(prev => prev.includes(category) ? prev.filter(i => i !== category) : [...prev, category]);
    };

    const filteredProducts = categories.length === 0
        ? props.products
        : props.products.filter(i => categories.includes(i.category as Category));

    const all = categories.length === 0;

    return (
        <div className='Products'>
            <div className='actions'>
                <ToggleBtn onChange={() => setCategories([])} text='Todo' state={all} />
                <ToggleBtn onChange={() => toggleCategory('food')} text='Alimentos' state={categories.includes('food')} />
                <ToggleBtn onChange={() => toggleCategory('drink')} text='Bebidas' state={categories.includes('drink')} />
                <ToggleBtn onChange={() => toggleCategory('dessert')} text='Postres' state={categories.includes('dessert')} />
                <ToggleBtn onChange={() => toggleCategory('bakery')} text='Panadería' state={categories.includes('bakery')} />
                <ToggleBtn onChange={() => toggleCategory('snack')} text='Snacks' state={categories.includes('snack')} />
                <ToggleBtn onChange={() => toggleCategory('complement')} text='Complementos' state={categories.includes('complement')} />
            </div>
            <div className='cataloge'>
                {filteredProducts.map(i => (
                    <ProductCard isEditable={props.isEditable} key={i.id} product={i} />
                ))}
            </div>
        </div>
    );
}