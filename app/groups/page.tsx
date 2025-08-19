export default function GroupsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold">👥 ห้องพูดคุยแนะนำหนังสือ</h1>
      <ul className="mt-6 space-y-3">
        <li className="p-4 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          กลุ่มนิยาย
        </li>
        <li className="p-4 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          กลุ่มวิทยาศาสตร์
        </li>
        <li className="p-4 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          กลุ่มธุรกิจ
        </li>
      </ul>
    </main>
  );
}
