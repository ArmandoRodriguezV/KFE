import './Orders.css';
import type { OrderState } from '../../../../domain/models/order/Order';
import type { Product } from '../../../../domain/models/product/Product';
import OrderCard from '../OrderCard/OrderCard';
import OrdersVM from './OrdersVM';
import { useState } from 'react';

interface IOrders {
    products: Product[];
}

export default function Orders(props: IOrders) {
    const { createNewOrder, finaliceOrder, findSingleOrder, orders, acount, allOrders, order } = OrdersVM();

    const [currentOrderId, setCurrentOrderId] = useState<number>();
    const [counter, setCount] = useState(0);

    const counterHandle = (c: number) => {
        setCount(c);
    }

    const selectState = counter <= 0 || order?.state == 'cancelled' || order?.state == 'paid';
    const pendingOrder = allOrders.filter(i => i.state === 'pending')

    return (
        <div className='Orders'>
            <div className='actions'>
                <p className=''>Ordenes pendientes</p>
                <select
                    disabled={pendingOrder.length == 0}
                    className='orders'
                    onChange={(e) => {
                        const value = Number(e.target.value);
                        findSingleOrder(value);
                        setCurrentOrderId(value);
                    }}
                >
                    {
                        pendingOrder.map(i => (
                            <option value={i.id}>Orden {i.id}</option>
                        ))
                    }
                </select>
                <input
                    type="number"
                    placeholder="Buscar por numero de orden"
                    value={currentOrderId}
                    onChange={async (e) => {
                        setCurrentOrderId(Number(e.target.value))
                    }}
                    onKeyDown={async (e) => {
                        if (e.key === 'Enter')
                            await findSingleOrder(currentOrderId)
                        setCurrentOrderId(currentOrderId)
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