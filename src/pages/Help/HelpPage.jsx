export default function HelpPage() {
  const items = ['FAQ', 'Contact Support', 'Documentation'];

  return (
    <div className="page-pad">
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">Help</h1>
      <div className="space-y-[10px]">
        {items.map((item) => (
          <div key={item} className="flex h-[62px] items-center bg-[#f3f3f4] px-5 text-[16px] font-medium text-[#111]">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
