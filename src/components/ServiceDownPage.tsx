export default function ServiceDownPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-[#ededed] px-6 py-12 font-sans select-none">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/80 text-xs font-mono text-neutral-400 tracking-wider uppercase">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          Service Suspended
        </div>

        <div className="space-y-3">
          <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-white font-mono">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-neutral-200">
            Website Temporarily Down
          </h2>
        </div>

        <div className="h-px w-16 bg-neutral-800 mx-auto" />

        <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
          Because the service payment has not been received, this website is
          currently down. Please contact the developer to resolve the pending
          billing and restore service.
        </p>

        <div className="pt-2">
          <span className="inline-block rounded-md border border-neutral-800 bg-neutral-900/60 px-4 py-2 text-xs font-mono text-neutral-500">
            CODE: 404_SERVICE_PAYMENT_PENDING
          </span>
        </div>
      </div>
    </div>
  );
}
