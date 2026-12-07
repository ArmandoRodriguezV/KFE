import './IconBtn.css';
import type { ReactElement } from 'react';

interface IIconBtn {
    icon: ReactElement;
    onClick: () => void;
    disable?: boolean;
    CSSClass?: string;
}

export default function IconBtn(props: IIconBtn) {
    return (
        <button
            className={`IconBtn primary-button ${props.CSSClass}`}
            disabled={props.disable}
            onClick={props.onClick}
        >
            {props.icon}
        </button>
    );
}