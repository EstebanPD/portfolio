export default function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="absolute left-1/2 top-[-10%] h-[38rem] w-[38rem] -translate-x-1/2 animate-blob rounded-full bg-violet-500/25 blur-[120px]" />
      <div className="absolute right-[-10%] top-1/3 h-[26rem] w-[26rem] animate-blob rounded-full bg-magenta-500/20 blur-[110px] [animation-delay:3s]" />
      <div className="absolute bottom-[-15%] left-[-5%] h-[30rem] w-[30rem] animate-blob rounded-full bg-cyan-500/20 blur-[110px] [animation-delay:6s]" />
    </div>
  );
}
