interface SectionHeaderProps {
  title: string;
}

export default function SectionHeader({
  title,
}: SectionHeaderProps) {
  return (
    <div className="mb-4">
      <h2 className="text-2xl font-semibold">
        {title}
      </h2>
    </div>
  );
}