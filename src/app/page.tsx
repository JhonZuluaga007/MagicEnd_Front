import { RewardsSectionHeader } from "@/features/home/components/RewardsSectionHeader";
import { RewardCardGrid } from "@/features/rewards/components/RewardCardGrid";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <RewardsSectionHeader />
      <RewardCardGrid />
    </main>
  );
}
