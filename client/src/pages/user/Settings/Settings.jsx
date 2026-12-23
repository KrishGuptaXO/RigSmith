import ProfileCard from "./components/ProfileCard";
import Button from "../../../components/common/Button";
import authStore from "../../../store/authStore";

export default function Settings() {
    const user = authStore((state) => state.user);
    const logout = authStore((state) => state.logout);

    return (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <ProfileCard />

            <div className="self-start rounded-2xl border border-zinc-800 bg-[#111827] p-8">
                <h2 className="text-2xl font-semibold text-white">Account</h2>

                <dl className="mt-6 space-y-4">
                    <div>
                        <dt className="text-sm text-zinc-500">Name</dt>
                        <dd className="text-white">{user?.name}</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-zinc-500">Email</dt>
                        <dd className="text-white">{user?.email}</dd>
                    </div>
                </dl>

                <div className="mt-8 flex justify-end">
                    <Button onClick={logout}>Sign Out</Button>
                </div>
            </div>
        </div>
    );
}