import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BoardDetailContent } from "@/features/catalog/components/board-detail-content";
import { getBoardById, mockBoards } from "@/features/catalog/mock-data";

interface BoardDetailPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return mockBoards.map((board) => ({ id: board.id }));
}

export function generateMetadata({ params }: BoardDetailPageProps): Metadata {
  const board = getBoardById(params.id);
  if (!board) return { title: "برد یافت نشد" };

  return {
    title: board.name,
    description: board.description,
  };
}

export default function BoardDetailPage({ params }: BoardDetailPageProps) {
  const board = getBoardById(params.id);
  if (!board) notFound();

  return <BoardDetailContent board={board} />;
}
