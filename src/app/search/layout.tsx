type LayoutProps = {
  children: React.ReactNode;
};
export default function Layout({ children }: LayoutProps) {
  return (
    <main className="flex-1 flex flex-col justify-between items-center">
      {children}
    </main>
  );
}
