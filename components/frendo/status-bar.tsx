import { BatteryFull, Signal, Wifi } from 'lucide-react'

export function StatusBar() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden h-14 bg-gradient-to-b from-background via-background/80 to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-50 hidden h-11 items-center justify-between px-7 text-foreground md:flex"
      >
        <span className="font-display text-[13px] font-semibold tracking-wide">9:41</span>
        <span className="flex items-center gap-1.5">
          <Signal className="size-[15px]" />
          <Wifi className="size-[15px]" />
          <BatteryFull className="size-[19px]" />
        </span>
      </div>
    </>
  )
}
