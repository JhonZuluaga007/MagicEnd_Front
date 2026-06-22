export function RewardsSectionHeader() {
  return (
    <div className="mb-10 text-center">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-4 py-1.5">
        <span className="text-sm">✨</span>
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-primary">
          Rewards Center
        </span>
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Unlock Premium Rewards
      </h1>
      <p className="mt-3 text-base text-slate-400 max-w-xl mx-auto">
        Earn points through daily check-ins, trading activity, and community participation.
        Redeem them for exclusive perks and benefits.
      </p>
    </div>
  );
}
