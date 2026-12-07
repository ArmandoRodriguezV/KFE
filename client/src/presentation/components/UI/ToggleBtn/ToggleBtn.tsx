import './ToggleBtn.css';

interface IToggleBtn {
    text: string;
    state: boolean;
    onChange: (val: boolean) => void;
}

export default function ToggleBtn(props: IToggleBtn) {
    return (
        <div
            className={`ToggleBtn ${props.state && 'active'}`}
            onClick={() => props.onChange(!props.state)}
        >
            {props.text}
        </div>
    );
}