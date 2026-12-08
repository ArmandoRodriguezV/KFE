import './OrderCard.css';
import type { Order } from '../../../../domain/models/order/Order';
import OrderCardVM from './OrderCardVM';
import type { Product } from '../../../../domain/models/product/Product';
import { BiPlus, BiMinus, BiTrash } from 'react-icons/bi';
import IconBtn from '../../UI/IconBtn/IconBtn';
import type { Acount } from '../../../../domain/models/acount/Acount';

interface IOrderCard {
    order: Order;
    products: Product[],
    counter: (c: number) => void;
    total?: Acount;
}

export default function OrderCard(props: IOrderCard) {
    const { ordersD, deleteProductForOrder, addProduct, subProduct } = OrderCardVM(props.order!, props.counter);

    const finalized = props.order.state == 'paid' || props.order.state == 'cancelled';

    return (
        <div className='OrderCard'>
            <div className='order-num'>
                <p className='order-title'>Orden #{props.order.id}</p>
                <p className={`order-state ${props.order.state}`}>{
                    props.order.state === "paid" ? 'pagado' :
                        props.order.state === "cancelled" ? 'canelado' :
                            props.order.state === "pending" && 'pendiente'
                }</p>
            </div>
            <div className='product-card'>
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio</th>
                            {!finalized && <th>Eliminar</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {ordersD.map(i => (
                            <tr key={i.product_id}>
                                <td>{props.products.find(prod => prod.id == i.product_id!)?.name}</td>
                                <td>
                                    <div className='update-quantity'>
                                        {
                                            !finalized &&
                                            <IconBtn
                                                disable={finalized}
                                                onClick={() => addProduct(i.product_id!, i.quantity!)}
                                                icon={<BiPlus />}
                                            />
                                        }
                                        {i.quantity}
                                        {
                                            !finalized &&
                                            <IconBtn
                                                disable={finalized}
                                                onClick={() => subProduct(i.product_id!, i.quantity!)}
                                                icon={<BiMinus />}
                                            />
                                        }

                                    </div>
                                </td>
                                <td>${Number(i.unit_price).toFixed(2)}</td>
                                {
                                    !finalized &&
                                    <td>
                                        <div className='delete-btn'>
                                            <IconBtn
                                                disable={finalized}
                                                onClick={() => deleteProductForOrder(i.product_id!)}
                                                icon={<BiTrash />}
                                            />
                                        </div>
                                    </td>
                                }
                            </tr>
                        ))}
                        {finalized &&
                            <tr>
                                <td>Total</td>
                                <td>{props.total?.total_products}</td>
                                <td>${Number(props.total?.total).toFixed(2)}</td>
                            </tr>
                        }
                    </tbody>
                </table>
            </div>
        </div >
    );
}