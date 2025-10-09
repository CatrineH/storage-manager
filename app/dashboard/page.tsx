import Sidebar from "@/app/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TrendingUp } from "lucide-react";

export default async function dashboardPage() {
  const user = await getCurrentUser();
  const userId = user.id;

  const [] = await Promise.all([
    prisma.product.count({ where: { userId } }),
    prisma.product.count({
      where: {
        userId,
        lowStockAt: { not: null },
        quantity: { lte: 5 },
      },
    }),
    prisma.product.findMany({
      where: { userId },
      select: { price: true, quantity: true, createdAt: true },
    }),
  ]);

  const totalProducts = await prisma.product.count({ where: { userId } });
  const lowStock = await prisma.product.count({
    where: {
      userId,
      lowStockAt: { not: null },
      quantity: { lte: 5 },
    },
  });

  const allProducts = await prisma.product.findMany({
    where: { userId },
    select: { price: true, quantity: true, createdAt: true },
  });

  const totalValue = allProducts.reduce(
    (sum, product) => sum + Number(product.price) * Number(product.quantity),
    0
  );

  const recent = await prisma.product.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/dashboard" />
      <main className="ml-64 p-8">
        {/* Header UI */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                Velkommen tilbake! Her er oversikten over lagerbeholdningen i
                dag.
              </p>
            </div>
          </div>
        </div>

        {/* Metrics UI */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg border border-grey-200 p-6">
            <h2 className="text-lg font-semibold text-grey-900 mb-6">
              Statistikk
            </h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl- font-bold text-grey-900">
                  {totalProducts}
                </div>
                <div className="text-sm text-gray-600">Alle Produkter</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-sm text-green-600">
                    +{totalProducts}
                  </span>
                  <TrendingUp className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl- font-bold text-grey-900">
                  {totalProducts}
                </div>
                <div className="text-sm text-gray-600">Verdi beholdning</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-sm text-green-600">
                    +kr{Number(totalValue).toFixed(0)}
                  </span>
                  <TrendingUp className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl- font-bold text-grey-900">
                  {lowStock}
                </div>
                <div className="text-sm text-gray-600">Få varer på lager</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-sm text-green-600">
                    +{Number(lowStock).toFixed(0)}
                  </span>
                  <TrendingUp className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
