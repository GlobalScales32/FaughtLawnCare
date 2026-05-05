const trustItems = [
  "Licensed & Insured",
  "Free Estimates",
  "Family Owned",
  "Satisfaction Guaranteed",
  "Serving Jasper, AR",
];

export default function TrustBar() {
  return (
    <div className="bg-green-dark py-5 px-[5%] flex items-center justify-center gap-12 flex-wrap">
      {trustItems.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="text-green-pale text-sm font-bold tracking-[1.5px] uppercase flex items-center gap-2">
            <span className="text-green-bright">✓</span> {item}
          </span>
          {index < trustItems.length - 1 && (
            <span className="hidden md:block w-1.5 h-1.5 bg-green-bright rounded-full ml-10" />
          )}
        </div>
      ))}
    </div>
  );
}
