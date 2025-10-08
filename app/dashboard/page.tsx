import Sidebar from "@/app/components/sidebar";

export default function dashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/dashboard" />
    </div>
  );
}
