export default function Table({ columns, data, actions }) {
    return (
        <table className="w-full border text-left">
            <thead>
            <tr className="bg-gray-100">
                {columns.map(c => (
                    <th key={c.key} className="p-2 border">{c.label}</th>
                ))}
                {actions && <th className="p-2 border">Действия</th>}
            </tr>
            </thead>

            <tbody>
            {data.map(row => (
                <tr key={row.id} className="border">
                    {columns.map(col => (
                        <td key={col.key} className="p-2 border">
                            {row[col.key]}
                        </td>
                    ))}
                    {actions && (
                        <td className="p-2 border">
                            {actions(row)}
                        </td>
                    )}
                </tr>
            ))}
            </tbody>
        </table>
    );
}
