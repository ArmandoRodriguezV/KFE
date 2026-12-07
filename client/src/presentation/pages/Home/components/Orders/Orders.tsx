import './Orders.css';
import type { OrderState } from '../../../../../domain/models/Order';
import OrderCard from '../../../../components/Shared/OrderCard/OrderCard';
import type { Product } from '../../../../../domain/models/Product';
import OrdersVM from './OrdersVM';
import { useState } from 'react';
import { useOrderUpdate } from '../../../../../infrastructure/contexts/OrderUpdateContext';

interface IOrders {
    products: Product[];
}

export default function Orders(props: IOrders) {
    const { createNewOrder, finaliceOrder, findSingleOrder, orders, acount } = OrdersVM();
    const { order } = useOrderUpdate();
    const [counter, setCount] = useState(0);
    const counterHandle = (c: number) => {
        setCount(c);
    }

    const selectState = counter <= 0 || order?.state == 'cancelled' || order?.state == 'paid';

    return (
        <div className='Orders'>
            <div className='actions'>
                <input
                    type="number"
                    placeholder="Buscar por numero de orden"
                    onChange={async (e) => {
                        await findSingleOrder(Number(e.target.value))
                    }}
                />

                <button className='primary-button' onClick={createNewOrder}> Generar nueva orden </button>
                <select
                    disabled={selectState}
                    onChange={(e) => finaliceOrder(e.target.value as OrderState)}>
                    <option value="none">Finalizar cuenta como</option>
                    <option value="paid">Pagada</option>
                    <option value="cancelled">Cancelada</option>
                </select>
            </div>
            <div className='order-container'>
                {
                    orders.length > 0 ? orders.map(i => (
                        <OrderCard
                            total={acount[0] && acount[0]}
                            counter={counterHandle}
                            products={props.products}
                            order={i} />
                    )) : <p>No hay ordenes existentes</p>
                }
            </div>
        </div>
    );
}