export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                    <h2 className="text-lg font-semibold text-zinc-400 mb-2">Users</h2>
                    <p className="text-3xl font-bold">Manage Users</p>
                    <p className="text-zinc-500 mt-2">View, edit, and remove users.</p>
                </div>

                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                    <h2 className="text-lg font-semibold text-zinc-400 mb-2">Participants</h2>
                    <p className="text-3xl font-bold">Manage Participants</p>
                    <p className="text-zinc-500 mt-2">Add or update housemates.</p>
                </div>

                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                    <h2 className="text-lg font-semibold text-zinc-400 mb-2">Comments</h2>
                    <p className="text-3xl font-bold">Moderation</p>
                    <p className="text-zinc-500 mt-2">Review and delete comments.</p>
                </div>
            </div>
        </div>
    );
}
