import { useEffect, useState } from "react";
import type { ProductBoard } from "../../../domain/models/dashboard/ProductData";
import { modules } from "../../../infrastructure/DI/DI";

export default function DashBoardVM() {
    const [ranking, setRanking] = useState<ProductBoard[]>([]);
    const [info, setInfo] = useState<ProductBoard[]>([]);
    const [history, setHistory] = useState<ProductBoard[]>([]);

    useEffect(() => {
        getRanking();
        getIfoByDate();
        getHistory();
    }, [])

    const getRanking = async () => {
        const data = await modules.dashboard.getRankingUc.exec();
        setRanking(data.payload);
    }

    const getIfoByDate = async (
        start: Date = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        end: Date = new Date()
    ) => {
        const data = await modules.dashboard.getInfoByDateUc.exec(start, end);
        setInfo(data.payload);
    }

    const getHistory = async () => {
        const data = await modules.dashboard.getHistoryUc.exec();
        setHistory(data.payload);
    }

    return { ranking, getIfoByDate, info, history }
}