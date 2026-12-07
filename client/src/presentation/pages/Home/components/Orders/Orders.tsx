import './Orders.css';
import type { OrderState } from '../../../../../domain/models/Order';
import OrderCard from '../../../../components/Shared/OrderCard/OrderCard';
import type { Product } from '../../../../../domain/models/Product';
import OrdersVM from './OrdersVM';

interface IOrders {
    products: Product[];
}

export default function Orders(props: IOrders) {
    const { createNewOrder, finaliceOrder, findSingleOrder, orders } = OrdersVM();

    return (
        <div className='Orders'>
            <div className='actions'>
                <input
                    onChange={(e) => findSingleOrder(Number(e.target.value))}
                    type="number"
                    className='searcher'
                    placeholder='Buscar por numero de orden' />

                <button className='primary-button' onClick={createNewOrder}> Generar nueva orden </button>
                <select
                    onChange={(e) => finaliceOrder(e.target.value as OrderState)}>
                    <option value="">Finalizar cuenta como</option>
                    <option value="pending">Pendiente</option>
                    <option value="paid">Pagada</option>
                    <option value="cancelled">Cancelada</option>
                </select>
            </div>
            <div className='order-container'>
                {
                    orders.map(i => (
                        <OrderCard products={props.products} order={i} />
                    ))
                }
            </div>
        </div>
    );
}