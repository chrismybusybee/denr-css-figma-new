import { useState } from "react";
import KnowledgeBaseCard from "../../imports/Card-168-2168";
import KnowledgeBaseAddPage from "../../imports/KnowledgeBase2-168-3183";
import KnowledgeBaseAddPage2 from "../../imports/KnowledgeBase2-176-3084";
import KnowledgeBaseEditPage from "../../imports/KnowledgeBase2-169-4882";
import KnowledgeBaseViewPage from "../../imports/KnowledgeBase2-174-1069";
import KnowledgeBaseAddFormPage from "../../imports/KnowledgeBase2-215-1024";

export default function KnowledgeBaseWrapper() {
  const [view, setView] = useState<"list" | "add" | "add2" | "addForm" | "edit" | "view">("list");

  if (view === "view") {
    return <KnowledgeBaseViewPage onBackClick={() => setView("list")} />;
  }

  if (view === "edit") {
    return <KnowledgeBaseEditPage onBackClick={() => setView("list")} />;
  }

  if (view === "add") {
    return <KnowledgeBaseAddPage onBackClick={() => setView("list")} />;
  }

  if (view === "add2") {
    return <KnowledgeBaseAddPage2 onBackClick={() => setView("list")} />;
  }

  if (view === "addForm") {
    return <KnowledgeBaseAddFormPage onBackClick={() => setView("list")} />;
  }

  return (
    <KnowledgeBaseCard 
      onAddClick={() => setView("addForm")} 
      onEditClick={() => setView("edit")}
      onViewClick={() => setView("view")}
      onAdd2Click={() => setView("add2")}
    />
  );
}