import { LoadingState } from "@/components/shared/loading-state";

export default function BoardDetailLoading() {
  return (
    <div className="container py-10 md:py-14">
      <LoadingState variant="cards" />
    </div>
  );
}
