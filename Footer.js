export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-16 py-10">
      <div className="max-w-6xl mx-auto px-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-meta text-sm text-ink-soft">
          © {new Date().getFullYear()} مجلة ظلال الفكرة — جميع الحقوق محفوظة
        </p>
        <p className="font-meta text-sm text-ink-soft">تصميم وتطوير جديد للمجلة</p>
      </div>
    </footer>
  );
}
