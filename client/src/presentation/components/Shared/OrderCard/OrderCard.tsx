import './OrderCard.css';
import type { Order } from '../../../../domain/models/Order';
import OrderCardVM from './OrderCardVM';
import type { Product } from '../../../../domain/models/Product';
import { BiPlus, BiMinus, BiTrash } from 'react-icons/bi';

interface IOrderCard {
    order: Order;
    products: Product[],
}

export default function OrderCard(props: IOrderCard) {
    const { ordersD, deleteProductForOrder, addProduct, subProduct } = OrderCardVM(props.order.id!);

    return (
        <div className='OrderCard'>
            <div className='order-num'>
                <p className='order-title'>Orden #{props.order.id}</p>
                <p className='order-title'>{props.order.state}</p>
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
                                        <button
                                            onClick={() => subProduct(i.product_id!, i.quantity!)}
                                        ><BiMinus /></button>
                                        {i.quantity}
                                        <button
                                            onClick={() => addProduct(i.product_id!, i.quantity!)}
                                        ><BiPlus /></button>
                                    </div>
                                </td>
                                <td>${Number(i.unit_price).toFixed(2)}</td>
                                <td>
                                    <div className='delete-btn'>
                                        <button
                                            onClick={() => deleteProductForOrder(i.product_id!)}
                                            className='trash'>
                                            <BiTrash />
                                        </button>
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