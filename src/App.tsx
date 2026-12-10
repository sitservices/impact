import { Laptop } from 'lucide-react';

export default function App() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 text-gray-900">
      <div className="flex items-center gap-3">
        <Laptop className="h-7 w-7 text-sky-600" />
        <h1 className="text-3xl font-bold tracking-tight">SITS Impact</h1>
      </div>
      <p className="mt-3 text-gray-600">
        Student Information Technology Services — refurbishment &amp; donation impact.
      </p>
    </main>
  );
}
