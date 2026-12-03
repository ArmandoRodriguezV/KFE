import './Input.css';
import { useState, type ChangeEventHandler } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';

interface IInput {
    type: "text" | "password";
    label?: string;
    placeholder?: string;
    onChange?: (e: ChangeEventHandler<HTMLInputElement>) => void;
    register?: UseFormRegisterReturn;
    error?: any;
}

export default function Input(props: IInput) {
    const isPassword = props.type === "password";
    const [show, setShow] = useState(!isPassword);
    const [initType, setType] = useState(props.type);

    const handle = () => {
        setShow(!show);
        setType(!show ? "text" : "password");
    }

    const existError = props.error;

    return (
        <div className='Input'>
            {props.label && <p className='label'>{props.label}</p>}
            <div className='Input-component' style={{ borderColor: existError && "var(--error)" }}>
                <input
                    {...props.register}
                    type={initType}
                    placeholder={props.placeholder}
                />
                {
                    isPassword &&
                    <div className='show' style={{ color: existError && "var(--error)" }} onClick={handle}>
                        {show ? <FaRegEye /> : <FaRegEyeSlash />}
                    </div>
                }
            </div>
            {existError && <p className='errorMsg'>{props.error.message}</p>}
        </div>
    );
}