export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold">⚙️ ตั้งค่าบัญชี</h1>

      <form className="mt-6 space-y-4 max-w-md">
        <input
          type="password"
          placeholder="รหัสผ่านใหม่"
          className="w-full p-2 border rounded-lg"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
          เปลี่ยนรหัสผ่าน
        </button>
      </form>
    </main>
  );
}
