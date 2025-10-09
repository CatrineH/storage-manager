import { Link, ChevronLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  searchParams: Record<string, string>;
}

export default function Pagination({
  currentPage,
  totalPages,
  baseUrl,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-1">
      <Link
        href=""
        className={`flex items-center px-3 text-sm font-medium rounded-lg ${
          currentPage <= 1
            ? "text-grey-400 coursor-not-allowd bg-gray-100"
            : "text-gray-700 hover:bg-gray-100 bg-white norder border-gray-300"
        }`}
        aria-disabled={currentPage <= 1}
      >
        <ChevronLeft /> Tilbake
      </Link>
      <Link
        href=""
        className={`flex items-center px-3 text-sm font-medium rounded-lg ${
          currentPage >= totalPages
            ? "text-grey-400 coursor-not-allowd bg-gray-100"
            : "text-gray-700 hover:bg-gray-100 bg-white norder border-gray-300"
        }`}
        aria-disabled={currentPage >= totalPages}
      >
        <ChevronsRight /> Neste
      </Link>
    </nav>
  );
}
