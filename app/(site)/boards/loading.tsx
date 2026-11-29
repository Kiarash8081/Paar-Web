import { LoadingState } from "@/components/shared/loading-state";

export default function BoardsLoading() {
  return (
    <div className="container py-10 md:py-14">
      <LoadingState variant="cards" />
    </div>
  );
}
