import './SideBar.css';
import { useState } from 'react';
import ReactiveIconButton from '../ReactiveIconButton/ReactiveIconButton';
import SideBarProfile from '../SideBarProfile/SideBarProfile';
import { CiLogout } from "react-icons/ci";
import useSideBarVM from './SideBarVM';

export default function SideBar() {
    const [collapse, setCollapse] = useState(false);
    const { logoutHandle } = useSideBarVM();

    return (
        <div
            onMouseEnter={() => setCollapse(true)}
            onMouseLeave={() => setCollapse(false)}
            className={`SideBar ${collapse && "open"}`}
        >
            <SideBarProfile collapse={collapse} />
            <h2>KFE</h2>
            <div className='main-buttons'>

            </div>
            <ReactiveIconButton
                collapse={collapse}
                icon={<CiLogout />}
                onClick={logoutHandle}
                text='Salir'
            />
        </div>
    );
}