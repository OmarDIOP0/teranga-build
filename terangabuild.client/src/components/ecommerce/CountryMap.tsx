interface CountryMapProps {
  mapColor?: string;
}

export default function CountryMap({ mapColor: _ }: CountryMapProps) {
  return (
    <div className="flex items-center justify-center h-full w-full rounded-lg bg-gray-50 dark:bg-gray-800 border border-dashed border-gray-200 dark:border-gray-700">
      <span className="text-sm text-gray-400 dark:text-gray-500">
        Carte mondiale
      </span>
    </div>
  );
}
