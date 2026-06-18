import type { HeaderProps } from "../types";

export default function Header({title}:HeaderProps) {
  return (
    <>
    <header className="mb-6">
      <h2 className="font-[playfair_Display] text-3xl font-bold tracking-widest">{title}</h2>
    </header>
    </>
  )
}
