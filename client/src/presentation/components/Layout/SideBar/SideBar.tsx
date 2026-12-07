import './SideBar.css';
import SideBarOption from '../../Shared/SideBarOption/SideBarOption';
import { BiCart, BiChart, BiShoppingBag } from 'react-icons/bi';

export default function SideBar() {
    return (
        <div className='SideBar'>
            <p className='title'> KFE </p>
            <div className='actions'>
                <SideBarOption icon={<BiCart />} text='POS' />
                <SideBarOption icon={<BiShoppingBag />} text='Productos' />
                <SideBarOption icon={<BiChart />} text='Dashboard' />
            </div>
        </div>
    );
}