export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold">📊 Admin Dashboard</h1>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg">👥 สมาชิกทั้งหมด: 120</div>
        <div className="p-4 border rounded-lg">📝 โพสต์ทั้งหมด: 450</div>
      </div>
    </main>
  );
}
