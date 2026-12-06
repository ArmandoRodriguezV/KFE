import './Home.css';
import SideBar from '../../components/SideBar/SideBar';
import HomeVM from './HomeVM';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function Home() {
    const { products, bill, updateBill } = HomeVM();

    const subtotal = bill.reduce((total, product) => {
        return total + (Number(product.price) * product.amount!);
    }, 0);

    const totalProducts = bill.reduce((total, product) => {
        return total + (Number(product.amount));
    }, 0);

    return (
        <main className='Home'>
            <SideBar />
            <div className='area products'>
                <div className='product-list'>
                    <p className='category'>Alimentos</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Comida").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Bebidas</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Bebida").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Postre</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Postre").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Panaderia</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Panaderia").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Snacks</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Snack").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Complementos</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Complemento").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                    <p className='category'>Combos</p>
                    <div className='cards-container'>
                        {
                            products.filter((v) => v.category == "Combo").map(v =>
                                <ProductCard registerProduct={updateBill} product={v} />
                            )
                        }
                    </div>
                </div>
                <div className='count'>
                    <table>
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>Precio</th>
                                <th>Cantidad</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                bill.map((v, _) => (
                                    <tr>
                                        <td>{v.name}</td>
                                        <td>${Number(v.price).toFixed(2)}</td>
                                        <td>{v.amount}</td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td><strong>Sub total:</strong></td>
                                <td>${subtotal.toFixed(2)}</td>
                                <td>{bill.length == 0 ? "---" : totalProducts}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}