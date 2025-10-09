import { getCurrentUser } from "@/lib/auth";
import Sidebar from "../components/sidebar";
import Link from "next/link";

export default async function AddProductPage() {
  const user = await getCurrentUser();
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/add-product" />

      <main className="ml-64 p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-500">
                Legg til produkt{" "}
              </h1>
              <p className="text-sm text-gray-500">
                Oppdater lagerbeholdningen{" "}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <form className="space-y-6" action="">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Produkt navn*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  placeholder="Legg til produktnavn"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="quantity"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Antall*
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    min="0"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Pris*
                  </label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    step="0.01"
                    min="0"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    placeholder="0.0"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="SKU"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  SKU*
                </label>
                <input
                  type="number"
                  id="SKU"
                  name="SKU"
                  min="0"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  placeholder="Legg til strekkode"
                />
              </div>

              <div>
                <label
                  htmlFor="lowStockAt"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Angi lavest lagerterskel for produktet
                </label>
                <input
                  type="number"
                  id="lowStockAt"
                  name="lowStockAt"
                  min="0"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  placeholder="0"
                />
              </div>
              <div className="flex gap-5">
                <button
                  type="submit"
                  className="px-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover_bg-blue-700"
                >
                  Legg til
                </button>
                <Link
                  href="/inventory"
                  className="px-6 py-3 bg-grey-200 text-grey-800 rounded-lg hover_bg-grey-300"
                >
                  Avbryt
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
