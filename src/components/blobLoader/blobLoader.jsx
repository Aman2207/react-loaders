import './blobLoader.css';

export default function LiquidLoader() {
  return (
    <>
      <div className="w-50 h-40 flex items-center justify-center font-['Montserrat',system-ui]">
        <div className="w-[200px] text-center">
          <h1 className="mb-2 text-[56px] font-bold tracking-wide">
            Loader
          </h1>

          <div className="relative mx-auto mt-4 h-4 w-[200px] liquid-filter">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <span
                key={i}
                style={{ "--i": i }}
                className="liquid-dot"
              />
            ))}
          </div>
        </div>
      </div>

      {/* SVG filter */}
      <svg width="0" height="0">
        <filter id="liquid">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          <feColorMatrix
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 8 -4
            "
          />
        </filter>
      </svg>
    </>
  );
}
