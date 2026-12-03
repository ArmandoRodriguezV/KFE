import './Button.css';

interface IButton {
    type: "submit" | "button";
    text: string;
    isLoad: boolean;
}

export default function Button(props: IButton) {
    return (
        <button type={props.type} className='Button'>
            {props.isLoad ? <div className='button-loader' /> : props.text}
        </button>
    );
}