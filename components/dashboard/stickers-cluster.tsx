export default function StickerCluster() {
    return (
        <div
      aria-hidden="true"
      className="mx-auto grid w-full max-w-sm grid-cols-2 gap-4 p-1"
    >
             <span className="-rotate-6 border-2 border-ink bg-sun px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-3 transition duration-300 cursor-default">
        remeras
      </span>
      <span className="rotate-4 border-2 border-ink bg-white px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-[-2deg] transition duration-300">
        stickers
      </span>
      <span className="rotate-2 border-2 border-ink bg-paper px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-[-2deg] transition duration-300">
        buzos
      </span>
      <span className="-rotate-3 border-2 border-ink bg-sun px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-3 transition duration-300">
        botellas
      </span>
      <span className="col-span-2 rotate-[-1deg] border-2 border-ink bg-ink px-3 py-4 text-center font-display text-base font-semibold text-paper shadow-[4px_4px_0_0_var(--cobalt)] transition duration-300">
        taller propio · Córdoba
      </span>
        </div>
    )
}
