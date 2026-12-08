import type { ProductBoard } from '../../../../../domain/models/dashboard/ProductData';
import './Ranking.css';

interface IRanking {
    productData: ProductBoard[]
}

export default function Ranking(props: IRanking) {
    return (
        <div className='Ranking'>
            <p>Los 3 productos más vendidos</p>
            <table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Ventas totales</th>
                        <th>Ganacias totales</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        props.productData.map(i => (
                            <tr>
                                <td>{i.product_name}</td>
                                <td>{i.total_sold}</td>
                                <td>${Number(i.total_gain).toFixed(2)}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}