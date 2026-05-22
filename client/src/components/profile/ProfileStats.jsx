const stats = [
    {
        label: "Posts",
        value: "128",
    },
    {
        label: "Karma",
        value: "12.4k",
    },
    {
        label: "Communities",
        value: "18",
    },
];

const ProfileStats = () => {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
                <div key={index}
                    className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6"
                >
                    <p className="text-zinc-500 text-sm">{stat.label}</p>
                    <h2 className="tex-3xl font-black mt-3">{stat.value}</h2>
                </div>
            ))}
        </section>
    );
};

export default ProfileStats;