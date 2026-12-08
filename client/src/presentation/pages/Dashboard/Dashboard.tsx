import './Dashboard.css';
import MainLayout from '../../components/Layout/MainLayout/MainLayout';
import SideBar from '../../components/Layout/SideBar/SideBar';
import Ranking from './Components/Ranking/Ranking';
import DashBoardVM from './DashboardVM';
import Graph from './Components/Graph/Graph';
import History from './Components/History/History';

export default function Dashboard() {
    const { ranking, info, getIfoByDate, history } = DashBoardVM();

    return (
        <main className='Dashboard'>
            <SideBar />
            <MainLayout>
                <p className='title'>Dashboard</p>
                <div className='container'>
                    <div className='column-cont'>
                        <Ranking productData={ranking} />
                        <History history={history} />
                    </div>
                    <Graph getData={getIfoByDate} productData={info} />
                </div>
            </MainLayout>
        </main>
    );
}