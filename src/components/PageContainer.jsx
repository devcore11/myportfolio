import GlowingBg from "./GlowingBg";

export default function PageContainer({ children }) {
  return (
    <main className="relative min-h-[70vh] py-12">
      <GlowingBg />
      <div className=" max-w-[1300px] mx-auto px-5 md:px-10 xl:px-20 ">{children}</div>
    </main>
  );
}
