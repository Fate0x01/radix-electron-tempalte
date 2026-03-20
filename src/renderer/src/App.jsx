import * as Dialog from '@radix-ui/react-dialog'
import Versions from './components/Versions'

function App() {
  const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-200/10 bg-slate-900/70 p-8 shadow-2xl backdrop-blur-xl">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-red-500">
          electron-vite
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-100 md:text-4xl">
          Tailwind CSS + Radix UI are ready
        </h1>
        <p className="mt-3 text-base text-slate-300">
          You can now style with Tailwind utilities and compose UI with Radix primitives. Press{' '}
          <code>F12</code> to inspect the renderer.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://electron-vite.org/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-2 text-sm font-medium text-cyan-200 transition hover:border-cyan-200/60 hover:bg-cyan-300/20"
          >
            Documentation
          </a>
          <button
            type="button"
            onClick={ipcHandle}
            className="rounded-full border border-slate-300/20 bg-slate-700/60 px-5 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-600/80"
          >
            Send IPC
          </button>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-5 py-2 text-sm font-medium text-emerald-200 transition hover:border-emerald-200/70 hover:bg-emerald-300/20"
              >
                Open Radix Dialog
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
              <Dialog.Content className="fixed top-1/2 left-1/2 w-[min(90vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-200/15 bg-slate-900 p-6 shadow-2xl outline-none">
                <Dialog.Title className="text-lg font-semibold text-slate-100">
                  Radix Dialog Works
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-sm leading-6 text-slate-300">
                  This modal is rendered by <code>@radix-ui/react-dialog</code> and styled with
                  Tailwind CSS.
                </Dialog.Description>
                <div className="mt-6 flex justify-end">
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300/20 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
                    >
                      Close
                    </button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </section>
      <Versions />
    </main>
  )
}

export default App
