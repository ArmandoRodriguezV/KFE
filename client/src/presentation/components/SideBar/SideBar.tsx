import SideBarProfile from '../SideBarProfile/SideBarProfile';
import './SideBar.css';
import { useState } from 'react';

export default function SideBar() {
    const [collapse, setCollapse] = useState(false);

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
        </div>
    );
}