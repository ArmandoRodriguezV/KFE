import './OrderCard.css';
import type { Order } from '../../../../domain/models/Order';
import OrderCardVM from './OrderCardVM';
import type { Product } from '../../../../domain/models/Product';
import { BiPlus, BiMinus, BiTrash } from 'react-icons/bi';
import IconBtn from '../../UI/IconBtn/IconBtn';

interface IOrderCard {
    order: Order;
    products: Product[],
    
}

export default function OrderCard(props: IOrderCard) {
    const { ordersD, deleteProductForOrder, addProduct, subProduct } = OrderCardVM(props.order!);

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
                            <th>Eliminar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ordersD.map(i => (
                            <tr key={i.product_id}>
                                <td>{props.products.find(prod => prod.id == i.product_id!)?.name}</td>
                                <td>
                                    <div className='update-quantity'>
                                        <IconBtn
                                            disable={props.order.state == 'paid'}
                                            onClick={() => subProduct(i.product_id!, i.quantity!)}
                                            icon={<BiMinus />}
                                        />
                                        {i.quantity}
                                        <IconBtn
                                            disable={props.order.state == 'paid'}
                                            onClick={() => addProduct(i.product_id!, i.quantity!)}
                                            icon={<BiPlus />}
                                        />
                                    </div>
                                </td>
                                <td>${Number(i.unit_price).toFixed(2)}</td>
                                <td>
                                    <div className='delete-btn'>
                                        <IconBtn
                                            disable={props.order.state == 'paid'}
                                            onClick={() => deleteProductForOrder(i.product_id!)}
                                            icon={<BiTrash />}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}