import './MainLayout.css';
import type { ReactNode } from 'react';

interface IMainLayout {
    children: ReactNode;
    CSSClass?: string;
}

export default function MainLayout(props: IMainLayout) {
    return (
        <div className={`MainLayout ${props.CSSClass}`}>
            {props.children}
        </div>
    );
}