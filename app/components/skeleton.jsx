export default function Skeleton({ data, title }) {
  return (
    <div className=" w-full p-4">
      <h1 className="text-2xl font-bold bg-white text-center mb-2">{title}</h1>
      <div className="overflow-x-auto max-h-120 overflow-y-auto scroll-smooth">
        <table className="table-auto border-collapse border border-gray-400 w-full">
          <thead className="bg-gray-200 sticky top-0">
            <tr>
              <th className="border border-gray-300 px-4 py-2">SN</th>
              {data.length > 0 &&
                Object.keys(data[0]).map((key) => (
                  <th
                    key={key}
                    className="border border-gray-300 px-4 py-2 bg-gray-200"
                  >
                    {key}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="">
            {data.map((item, index) => (
              <tr key={index}>
                <td className="border border-gray-300 px-4 py-2">
                  {index + 1}
                </td>
                {Object.values(item).map((value, idx) => (
                  <td key={idx} className="border border-gray-300 px-4 py-2">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
