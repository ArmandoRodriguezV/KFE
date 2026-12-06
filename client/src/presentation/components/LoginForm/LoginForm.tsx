import './LoginForm.css';
import { useForm } from 'react-hook-form';
import Input from '../Input/Input';
import { modules } from '../../../infrastructure/DI/DI';
import { useNavigate } from 'react-router-dom';
import { Router } from '../../../infrastructure/router/Router';
import Button from '../Button/Button';
import { useState } from 'react';

interface ILoginForm {
    username: string;
    password: string;
}

export default function LoginForm() {
    const [load, isLoad] = useState(false);
    const nav = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm<ILoginForm>();

    const handle = async (data: ILoginForm) => {
        isLoad(true);
        try {
            const resp = await modules.user.loginUc.exec(data.username, data.password);
            if (resp) nav(Router.HOME);
        } finally {
            isLoad(false);
        }
    }

    return (
        <form onSubmit={handleSubmit(handle)} className='Login form'>
            <p className='logo'>KFE</p>
            <Input
                type='text'
                label='Nombre de usuario'
                placeholder='Ej. nombre.apellido'
                register={register('username', { required: "Se requiere este campo" })}
                error={errors.username}
            />
            <Input
                type='password'
                label='Contraseña'
                register={register('password', { required: "Se requiere este campo" })}
                error={errors.password}
            />
            <Button type='submit' isLoad={load} text='Iniciar sesión' />
        </form>
    );
}