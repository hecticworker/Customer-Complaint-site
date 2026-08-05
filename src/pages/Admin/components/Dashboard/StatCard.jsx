export default function StatCard({
    title,
    value,
    color,
}) {
    return (
        <div
            className={`rounded-2xl bg-gradient-to-br ${color}
            p-6 text-white shadow-lg transition
            hover:-translate-y-1`}
        >
            <h3 className="text-lg">
                {title}
            </h3>

            <h1 className="mt-3 text-5xl font-bold">
                {value}
            </h1>
        </div>
    );
}