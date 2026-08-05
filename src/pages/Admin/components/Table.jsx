import Button from "../../../components/Button";

export default function Table({
  columns,
  rows = [],
  actions = [],
  onRowClick,
  emptyMessage = "No data found",
}) {
  if (!rows.length) {
    return (
      <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-12 text-center text-lg text-slate-400 shadow-lg">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-700 bg-slate-800/60 shadow-xl">

      <table className="min-w-full">

        <thead className="bg-slate-900">
          <tr>
            {columns.map(({ key, title }) => (
              <th
                key={key}
                className="border border-slate-700 px-5 py-4 text-left font-semibold text-cyan-400"
              >
                {title}
              </th>
            ))}

            {!!actions.length && (
              <th className="border border-slate-700 px-5 py-4 text-center font-semibold text-cyan-400">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-slate-700 transition hover:bg-slate-800 ${onRowClick ? "cursor-pointer" : ""
                }`}
            >
              {columns.map(({ key, render }) => (
                <td
                  key={key}
                  className="border border-slate-700 px-5 py-4 text-slate-200"
                >
                  {render ? render(row) : row[key]}
                </td>
              ))}

              {!!actions.length && (
                <td className="border border-slate-700 px-5 py-4">

                  <div className="flex  items-center flex-wrap justify-center gap-1 xl:flex-nowrap">

                    {actions.map((action) => (
                      <Button
                        key={action.label || action.icon}
                        type="button"
                        variant={action.variant}
                        iconOnly={!!action.icon}
                        onClick={(e) => {
                          e.stopPropagation();
                          action.onClick(row);
                        }}
                      >
                        {action.icon || action.label}
                      </Button>
                    ))}

                  </div>

                </td>
              )}

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}