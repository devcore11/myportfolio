export default function GlowingBg({ position = "center" }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-1/4 top-0 w-[600px] h-[600px] rounded-full blur-[120px] bg-gradient-to-tr from-indigo-500 via-pink-400 to-cyan-400 opacity-50 animate-pulse" />
      <div className="absolute right-1/3 bottom-0 w-[500px] h-[500px] rounded-full blur-[100px] bg-gradient-to-br from-purple-500 via-blue-400 to-teal-300 opacity-50 animate-pulse" />
    </div>
  );
}