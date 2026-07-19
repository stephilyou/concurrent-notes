import { Suspense } from "react";
import { Sidebar } from "@/components/organisms/sidebar";
import { NotesList } from "@/components/organisms/notes-list";
import { Header } from "@/components/organisms/header";
import { AsyncEditPanel } from "@/components/organisms/edit-panel/async-edit-panel";
import { EditPanelSkeleton } from "@/components/organisms/edit-panel/edit-panel-skeleton";

interface PageProps {
  searchParams: Promise<{ noteId?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const { noteId } = await searchParams;

  return (
    <>
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <Header title="Notes" />

        <div className="flex gap-6">
          <NotesList />

          {noteId && (
            <Suspense key={noteId} fallback={<EditPanelSkeleton />}>
              <AsyncEditPanel noteId={noteId} />
            </Suspense>
          )}
        </div>
      </main>
    </>
  );
}
