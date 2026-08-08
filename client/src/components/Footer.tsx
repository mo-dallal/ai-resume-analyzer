export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AI Resume Analyzer. Built as a demo project.</p>
        <p>Your resume is analyzed on request and is not stored after processing.</p>
      </div>
    </footer>
  );
}
