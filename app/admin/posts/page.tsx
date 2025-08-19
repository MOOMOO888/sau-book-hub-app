export default function AdminPostsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-2xl font-bold">📝 จัดการโพสต์</h1>
      <div className="mt-6 space-y-3">
        <div className="p-4 border rounded-lg flex justify-between">
          <span>โพสต์จากสมาชิก A</span>
          <button className="px-3 py-1 bg-red-600 text-white rounded-lg">
            ลบ
          </button>
        </div>
      </div>
    </main>
  );
}
