'use client';

interface AdSlotProps {
  slotName: 'download-top' | 'download-bottom' | 'subject-mid';
  format?: 'banner' | 'rectangle';
}

export default function AdSlot({
  slotName,
  format = 'banner',
}: AdSlotProps) {
  const heightClass =
    format === 'rectangle' ? 'min-h-[250px] max-w-[336px]' : 'min-h-[90px] max-w-[728px]';

  return (
    <div
      data-ad-slot={slotName}
      className={`mx-auto flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 bg-stone-100/70 p-3 text-center ${heightClass}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
        Advertisement • {slotName}
      </span>
      <p className="mt-1 text-xs text-stone-400">
        Paste your Adsterra / AdSense script here before launch
      </p>
    </div>
  );
}