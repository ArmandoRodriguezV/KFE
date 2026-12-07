import './Home.css';
import MainLayout from '../../components/Layout/MainLayout/MainLayout';
import SideBar from '../../components/Layout/SideBar/SideBar';
import HomeVM from './HomeVM';
import Products from './components/Products/Products';
import Orders from './components/Orders/Orders';
import { UpdateProvider } from '../../../infrastructure/contexts/OrderUpdateContext';

export default function Home() {
    const { products, orders, findSingleOrder } = HomeVM();
    return (
        <main className='Home'>
            <UpdateProvider >
                <SideBar />
                <MainLayout >
                    <p className='title'>Punto de venta</p>
                    <div className='container'>
                        <Products products={products} />
                        <Orders products={products} findOrder={findSingleOrder} orders={orders} />
                    </div>
                </MainLayout>
            </UpdateProvider>
        </main >
    );
}