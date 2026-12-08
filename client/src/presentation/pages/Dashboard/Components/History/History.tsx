import './History.css';
import { Bar, BarChart, CartesianGrid, Label, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ProductBoard } from '../../../../../domain/models/dashboard/ProductData';

interface IHistory {
    history: ProductBoard[];
}

export default function History(props: IHistory) {
    const sortedData = [...props.history].sort(
        (a, b) => (b.total_gain ?? 0) - (a.total_gain ?? 0)
    );

    return (
        <div className='History'>
            <p className='tlt'>Historial de ganancias por producto</p>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sortedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-3)" />
                    <XAxis dataKey="product_name" stroke="var(--color-3)">
                        <Label value="Productos" position="insideBottom" offset={-5} fill="var(--color-3)" />
                    </XAxis>
                    <YAxis stroke="var(--color-3)">
                        <Label value="Ganancias ($)" angle={-90} position="insideLeft" fill="var(--color-3)" />
                    </YAxis>
                    <Tooltip
                        formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Ganancias']}
                        contentStyle={{
                            background: "var(--color-1)",
                            border: "none",
                            padding: "10px 15px"
                        }}
                    />
                    <Bar dataKey="total_gain" fill="var(--color-2-5)" radius={[5, 5, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
