import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { money } from './format.js';
const colors = { Food: '#d1495b', Travel: '#00798c', Shopping: '#edae49', Bills: '#30638e', Healthcare: '#52a675', Entertainment: '#8e5ea2', Others: '#7d8597' };
export default function CategoryChart({ data }) {
  if (!data.length) return <p>Add an expense to see where your money goes.</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={90}>
          {data.map(d => <Cell key={d.name} fill={colors[d.name]} />)}
        </Pie>
        <Tooltip formatter={money} />
        <Legend formatter={(name, item) => `${name}: ${money(item.payload.value)}`} />
      </PieChart>
    </ResponsiveContainer>
  );
}
