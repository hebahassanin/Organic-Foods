import type { HeaderProps } from "../types";

export default function Header({title}:HeaderProps) {
  return (
    <>
    <header className="ml-20 text-3xl font-medium mb-6">
      <h2>{title}</h2>
    </header>
    </>
  )
}
