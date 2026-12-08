import './Graph.css';
import { Bar, BarChart, CartesianGrid, Label, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ProductBoard } from '../../../../../domain/models/dashboard/ProductData';
import { useState } from 'react';

interface IGraph {
    productData: ProductBoard[];
    getData: (start: Date, end: Date) => void;
}

export default function Graph(props: IGraph) {
    const [start, setStart] = useState<Date>(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    const [end, setEnd] = useState<Date>(new Date());

    const sortedData = [...props.productData].sort(
        (a, b) => (b.total_sold ?? 0) - (a.total_sold ?? 0)
    );

    const handle = () => {
        if (start > end) return;
        props.getData(start, end);
    }

    return (
        <div className='Graph' >
            <p className='tlt'>Venta en lapso de tiempo</p>
            <div className='time-inpts'>
                <div className='inpt'>
                    <p>Fecha de inicio</p>
                    <input
                        type="date"
                        value={start.toISOString().split('T')[0]}
                        onChange={(e) => setStart(new Date(e.target.value))}
                    />
                </div>
                <div className='inpt'>
                    <p>Fecha de final</p>
                    <input
                        type="date"
                        value={end.toISOString().split('T')[0]}
                        onChange={(e) => setEnd(new Date(e.target.value))}
                    />
                </div>
            </div>
            <button onClick={handle} className='primary-button'>Bucar</button>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sortedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-3)" />
                    <XAxis dataKey="product_name" stroke="var(--color-3)" >
                        <Label value="Productos" position="insideBottom" offset={-5} fill="var(--color-3)" />
                    </XAxis>
                    <YAxis stroke="#aaa" >
                        <Label value="Unidades vendidas" angle={-90} position="insideLeft" fill="var(--color-3)" />
                    </YAxis >
                    <Tooltip
                        contentStyle={{
                            background: "var(--color-1)",
                            border: "none",
                            padding: "10px 15px"
                        }}
                    />
                    <Bar dataKey="total_sold" fill="var(--color-2-5)" radius={[5, 5, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div >
    );
}