import type { ReactElement } from 'react';
import './ReactiveIconButton.css';

interface IReactiveIconButton {
    icon: ReactElement;
    onClick: () => void;
    customClass?: string;
}

export default function ReactiveIconButton(props: IReactiveIconButton) {
    return (
        <div className={`IconButton ${props.customClass}`} onClick={props.onClick} >
            {props.icon}
        </div>
    );
}