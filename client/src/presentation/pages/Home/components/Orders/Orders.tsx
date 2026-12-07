import './Orders.css';
import type { Order } from '../../../../../domain/models/Order';
import OrderCard from '../../../../components/Shared/OrderCard/OrderCard';
import type { Product } from '../../../../../domain/models/Product';

interface IOrders {
    orders: Order[];
    products: Product[];
    findOrder: (id: number) => void;
}

export default function Orders(props: IOrders) {
    return (
        <div className='Orders'>
            <input
                onChange={(e) => props.findOrder(Number(e.target.value))}
                type="text"
                className='searcher'
                placeholder='Buscar por numero de orden' />
            <div className='order-container'>
                {
                    props.orders.map(i => (
                        <OrderCard products={props.products} order={i} />
                    ))
                }
            </div>
        </div>
    );
}