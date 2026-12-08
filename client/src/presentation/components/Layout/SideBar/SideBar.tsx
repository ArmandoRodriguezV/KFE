import './SideBar.css';
import SideBarOption from '../../Shared/SideBarOption/SideBarOption';
import { BiCart, BiChart, BiShoppingBag } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import { Router } from '../../../../infrastructure/router/Router';

export default function SideBar() {
    const nav = useNavigate();
    return (
        <div className='SideBar'>
            <p className='title'> KFE </p>
            <div className='actions'>
                <SideBarOption onClick={() => nav(Router.HOME)} icon={<BiCart />} text='POS' />
                <SideBarOption onClick={() => nav(Router.PRODUCTS)} icon={<BiShoppingBag />} text='Productos' />
                <SideBarOption onClick={() => nav(Router.DASHBOARD)} icon={<BiChart />} text='Dashboard' />
            </div>
        </div>
    );
}