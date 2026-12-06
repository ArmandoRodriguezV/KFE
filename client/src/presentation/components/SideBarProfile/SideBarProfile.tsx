import './SideBarProfile.css';
import type { User } from '../../../domain/models/User';

interface ISideBarProfile {
    collapse: boolean;
    user: User | null;
}

export default function SideBarProfile(props: ISideBarProfile) {
    return (
        <div className='SideBarProfile'>
            <p className='nm-area'>
                {props.user?.name![0]}
            </p>
            <div className={`info ${props.collapse && 'open'}`}>
                <p className='name'>{props.user?.name}</p>
                <p className='username'>{props.user?.username}</p>
                <p className='rol'>{props.user?.rol}</p>
            </div>
        </div>
    );
}