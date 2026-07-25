type Props = {
  title: string;
  value: number;
  color: string;
};

export default function StatCard({
  title,
  value,
  color,
}: Props) {
  return (
    <div
      className={`rounded-2xl p-6 ${color}`}
    >
      <h3 className="text-slate-300 text-sm">
        {title}
      </h3>

      <h1 className="text-4xl font-bold text-white mt-4">
        {value}
      </h1>
    </div>
  );
}