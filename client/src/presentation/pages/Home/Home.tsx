import './Home.css';
import MainLayout from '../../components/Layout/MainLayout/MainLayout';
import SideBar from '../../components/Layout/SideBar/SideBar';
import HomeVM from './HomeVM';
import Products from '../../components/Shared/Products/Products';
import Orders from '../../components/Shared/Orders/Orders';

export default function Home() {
    const { products } = HomeVM();
    return (
        <main className='Home'>
            <SideBar />
            <MainLayout >
                <p className='title'>Punto de venta</p>
                <div className='container'>
                    <Products products={products} />
                    <Orders products={products} />
                </div>
            </MainLayout>
        </main >
    );
}