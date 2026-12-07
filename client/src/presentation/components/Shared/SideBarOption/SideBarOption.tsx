import './SideBarOption.css';
import type { ReactElement } from 'react';

interface ISideBarOption {
    text: string;
    icon: ReactElement;
    onClick: () => void;
}

export default function SideBarOption(props: ISideBarOption) {
    return (
        <div
            onClick={props.onClick}
            className='SideBarOption'>
            <p className='icon'>{props.icon}</p>
            <p className='text'>{props.text}</p>
        </div>
    );
}