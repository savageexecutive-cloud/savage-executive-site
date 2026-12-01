import Image from "next/image";

export function Sheet() {
  return (
    <div className="sheet-stage">
      <div className="sheet">
        <Image
          src="/images/monday-hour-sheet.jpg"
          alt="The Monday Hour, a one-page weekly routine"
          width={1100}
          height={1424}
          sizes="(min-width: 1024px) 480px, 80vw"
        />
      </div>
    </div>
  );
}
