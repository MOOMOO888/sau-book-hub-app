export default function CreatePostPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold">✍️ เขียนรีวิว / แนะนำหนังสือ</h1>

      <form className="mt-6 space-y-4 max-w-lg">
        <input
          type="text"
          placeholder="ชื่อหนังสือ"
          className="w-full p-2 border rounded-lg"
        />
        <textarea
          placeholder="เขียนรีวิว..."
          className="w-full p-2 border rounded-lg"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          บันทึก
        </button>
      </form>
    </main>
  );
}
