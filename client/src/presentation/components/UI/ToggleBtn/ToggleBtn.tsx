import './ToggleBtn.css';

interface IToggleBtn {
    text: string;
    state: boolean;
    onChange: (val: boolean) => void;
    CSSClass?: string;
}

export default function ToggleBtn(props: IToggleBtn) {
    return (
        <div
            className={`ToggleBtn ${props.state && 'active'} ${props.CSSClass}`}
            onClick={() => props.onChange(!props.state)}
        >
            {props.text}
        </div>
    );
}