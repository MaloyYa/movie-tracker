export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex-1 flex flex-col justify-center">{children}</main>
  );
}
