import './SideBarOption.css';
import type { ReactElement } from 'react';

interface ISideBarOption {
    text: string;
    icon: ReactElement;
}

export default function SideBarOption(props: ISideBarOption) {
    return (
        <div className='SideBarOption'>
            <p className='icon'>{props.icon}</p>
            <p className='text'>{props.text}</p>
        </div>
    );
}