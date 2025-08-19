export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md p-6 border rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold">📝 สมัครสมาชิก</h1>
        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="ชื่อ"
            className="w-full p-2 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded-lg"
          />
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >
            สมัคร
          </button>
        </form>
      </div>
    </main>
  );
}
