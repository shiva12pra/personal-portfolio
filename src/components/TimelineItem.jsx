function TimelineItem({ entry }) {
  return (
    <div className="relative rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-6 shadow-card">
      <span
        aria-hidden="true"
        className="absolute -left-[29px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#C66A3D] bg-[#FAF9F6]"
      />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium text-[#C66A3D]">{entry.year}</p>
          <h3 className="mt-1 text-lg font-bold text-[#09090B]">{entry.title}</h3>
        </div>
        {entry.location ? (
          <span className="inline-flex w-fit rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#374151]">
            {entry.location}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm font-medium leading-6 text-[#1F2937]">{entry.institution}</p>
      <p className="mt-1.5 text-xs font-semibold text-[#374151]">{entry.details}</p>
    </div>
  );
}

export default TimelineItem;
