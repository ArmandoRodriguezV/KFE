import './SideBarProfile.css';
import { useProfile } from '../../../infrastructure/contexts/ProfileContext';

interface ISideBarProfile {
    collapse: boolean;
}

export default function SideBarProfile(props: ISideBarProfile) {
    const user = useProfile();
    return (
        <div className='SideBarProfile'>
            <p className='nm-area'>
                {user?.profile?.name![0]}
            </p>
            <div className={`info ${props.collapse && 'open'}`}>
                <p className='name'>{user?.profile?.name}</p>
                <p className='username'>{user?.profile?.username}</p>
                <p className='rol'>{user?.profile?.rol}</p>
            </div>
        </div>
    );
}