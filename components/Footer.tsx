export function Footer() {
  return (
    <footer className="w-full border-t border-aqua-200/50 dark:border-navy-800 bg-white/50 dark:bg-navy-900/50 backdrop-blur-sm py-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-lg font-black text-aqua-700 dark:text-aqua-400 font-heading">
            ◈ StudyMate <span className="text-slate-800 dark:text-slate-200">AI</span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Empowering students with instant, intelligent study materials.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm font-medium text-slate-600 dark:text-slate-400">
          <a href="#" className="hover:text-aqua-600 dark:hover:text-aqua-400 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-aqua-600 dark:hover:text-aqua-400 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-aqua-600 dark:hover:text-aqua-400 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
      <div className="mt-6 border-t border-aqua-100 dark:border-navy-800 pt-4 text-center text-xs text-slate-400 dark:text-slate-500">
        &copy; {new Date().getFullYear()} StudyMate AI. All rights reserved.
      </div>
    </footer>
  );
}
