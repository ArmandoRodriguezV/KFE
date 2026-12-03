import './LoginForm.css';
import { useForm } from 'react-hook-form';
import Input from '../Input/Input';
import { modules } from '../../../infrastructure/DI/DI';
import { useNavigate } from 'react-router-dom';
import { Router } from '../../../infrastructure/router/Router';
import { useProfile } from '../../../infrastructure/contexts/ProfileContext';

interface ILoginForm {
    username: string;
    password: string;
}

export default function LoginForm() {
    const nav = useNavigate();
    const profile = useProfile();
    const { register, handleSubmit, formState: { errors } } = useForm<ILoginForm>();

    const handle = async (data: ILoginForm) => {
        const resp = await modules.user.loginUc.exec(data.username, data.password);
        const user = await modules.user.getProfileUc.exec();
        profile?.setUser(user.payload);
        if (resp) nav(Router.HOME);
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
            <button className='submit-btn' type='submit'>Iniciar sesión</button>
        </form>
    );
}