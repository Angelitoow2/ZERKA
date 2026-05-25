import Image from "next/image";

export default function Logo() {
  return (
    <div className="hidden lg:flex absolute left-0 items-center justify-center bg-emerald-950/95 border border-stone-800 h-28 2xl:w-96 w-80 rounded-r-full overflow-visible">
      <Image
        src="/logo.png"
        alt="Logo"
        width={600}
        height={600}
        priority // carga el logo antes (ideal para navbar/header)
        className="w-full h-full object-contain scale-180"
      />
    </div>
  );
}
