import Link from "next/link";
import { stackServerApp } from "@/stack/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await stackServerApp.getUser();
  if (user) {
    redirect("/dashboard");
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-purple-100 flex items-center justify-center">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Din Storage Manager
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Strømlinjeformet beholdningssporing med vårt kraftige,
            brukervennlige styringssystem. Spor produkter, overvåk lagernivåer
            og øk verdifull innsikt.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/sign-in"
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-white-700 transition-colors"
            >
              Logg inn
            </Link>
            <Link
              href="#"
              className="bg-white text-black-600 px-8 py-3 rounded-lg font-semibold border-2 border-black-600 hover:bg-black-50 transition-colors"
            >
              Les mer
            </Link>
          </div>
          <span>
            <p className="p-8 text-gray-400 ">*Prosjektet er under utvikling</p>
          </span>
        </div>
      </div>
    </div>
  );
}
