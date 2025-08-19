export default function AdminUsersPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-2xl font-bold">👥 จัดการสมาชิก</h1>
      <ul className="mt-6 space-y-3">
        <li className="p-4 border rounded-lg flex justify-between">
          <span>user1@example.com</span>
          <button className="px-3 py-1 bg-red-600 text-white rounded-lg">
            Ban
          </button>
        </li>
      </ul>
    </main>
  );
}
