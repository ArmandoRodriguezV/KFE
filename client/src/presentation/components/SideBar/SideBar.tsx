import './SideBar.css';
import { useState } from 'react';
import ReactiveIconButton from '../ReactiveIconButton/ReactiveIconButton';
import SideBarProfile from '../SideBarProfile/SideBarProfile';
import { BiHomeAlt2, BiLogOut, BiUser } from "react-icons/bi";
import useSideBarVM from './SideBarVM';

export default function SideBar() {
    const [collapse, setCollapse] = useState(false);
    const { logoutHandle, profile } = useSideBarVM();

    return (
        <div
            onMouseEnter={() => setCollapse(true)}
            onMouseLeave={() => setCollapse(false)}
            className={`SideBar ${collapse && "open"}`}
        >
            <SideBarProfile user={profile} collapse={collapse} />
            <h2>KFE</h2>
            <div className='main-buttons'>
                <ReactiveIconButton
                    collapse={collapse}
                    icon={<BiHomeAlt2 />}
                    onClick={() => { }}
                    text='Tablero'
                />
                <ReactiveIconButton
                    collapse={collapse}
                    icon={<BiUser />}
                    onClick={() => { }}
                    text='Empleados'
                />
            </div>
            <ReactiveIconButton
                collapse={collapse}
                icon={<BiLogOut />}
                onClick={logoutHandle}
                text='Salir'
            />
        </div>
    );
}