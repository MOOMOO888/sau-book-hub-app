interface BookPageProps {
  params: { id: string };
}

export default function BookDetailPage({ params }: BookPageProps) {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">รายละเอียดหนังสือ ID: {params.id}</h1>
      <p className="mt-2 text-gray-600">รีวิวจากสมาชิกจะแสดงที่นี่</p>
    </main>
  );
}
