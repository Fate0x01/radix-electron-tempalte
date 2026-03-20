import { useState } from 'react'

function Versions() {
  const [versions] = useState(window.electron.process.versions)

  return (
    <ul className="fixed bottom-5 left-1/2 hidden -translate-x-1/2 overflow-hidden rounded-full border border-slate-300/15 bg-slate-950/80 text-xs text-slate-300 backdrop-blur md:flex">
      <li className="border-r border-slate-300/15 px-4 py-2">Electron v{versions.electron}</li>
      <li className="border-r border-slate-300/15 px-4 py-2">Chromium v{versions.chrome}</li>
      <li className="px-4 py-2">Node v{versions.node}</li>
    </ul>
  )
}

export default Versions
