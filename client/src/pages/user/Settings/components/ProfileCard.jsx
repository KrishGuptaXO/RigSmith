import { Camera} from "lucide-react";
import { useState } from "react";
import Avatar from "../../../../data/Avatars";
import AvatarModal from "./AvatarModal";
import authStore from "../../../../store/authStore";

export default function ProfileCard() {
    const [showAvatarModal, setShowAvatarModal] = useState(false);

    const user = authStore((state) => state.user);
    const updateUser = authStore((state) => state.updateUser);

    const avatar =
        Avatar.find((item) => item.id === user?.avatarId) ?? Avatar[0];

    const handleAvatarSave = (updatedUser) => {
        updateUser(updatedUser);
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111827]">
            <div className="flex flex-col items-center px-8 pt-8">
                <div className="relative">
                    <img
                        src={avatar.image}
                        alt="Profile avatar"
                        className="h-32 w-32 rounded-full border-4 border-[#111827] object-cover"
                    />

                    <button
                        type="button"
                        onClick={() => setShowAvatarModal(true)}
                        aria-label="Change profile avatar"
                        className="absolute bottom-1 right-1 cursor-pointer rounded-full bg-cyan-500 p-2 text-black transition duration-200 hover:scale-110"
                    >
                        <Camera size={16} />
                    </button>
                </div>

                <h2 className="mt-5 text-2xl font-semibold text-white">
                    {user?.name ?? "Customer"}
                </h2>

                <p className="mt-1 text-sm capitalize text-zinc-400">
                    {user?.role ?? "Customer"}
                </p>
            </div>

            <AvatarModal
                open={showAvatarModal}
                onClose={() => setShowAvatarModal(false)}
                avatarId={avatar.id}
                onSave={handleAvatarSave}
            />
        </div>
    );
}