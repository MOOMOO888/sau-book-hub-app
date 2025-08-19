interface GroupPageProps {
  params: { id: string };
}

export default function GroupDetailPage({ params }: GroupPageProps) {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold">ห้องพูดคุยกลุ่ม {params.id}</h1>

      <section className="mt-6 space-y-4">
        <div className="p-4 border rounded-lg">
          <p className="font-medium">สมาชิก B:</p>
          <p className="text-gray-600 dark:text-gray-300">
            แนะนำหนังสือเรื่อง X
          </p>
        </div>
      </section>
    </main>
  );
}
