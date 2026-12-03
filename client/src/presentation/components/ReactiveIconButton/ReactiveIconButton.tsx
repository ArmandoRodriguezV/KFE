import type { ReactElement } from 'react';
import './ReactiveIconButton.css';

interface IReactiveIconButton {
    icon: ReactElement;
    text: string;
    collapse: boolean;
    onClick: () => void;
    customClass?: string;
}

export default function ReactiveIconButton(props: IReactiveIconButton) {
    return (
        <div className={`IconButton ${props.customClass}`} onClick={props.onClick} >
            <div className='icon'>{props.icon}</div>
            <div className={`text ${props.collapse && 'open'}`} >
                {props.text}
            </div>
        </div >
    );
}