"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // CREATE
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState(0);

  // EDIT STATE
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editProgress, setEditProgress] = useState(0);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    setLoading(true);

    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    setProjects(data || []);
    setLoading(false);
  }

  // CREATE
  async function handleSubmit(e: any) {
    e.preventDefault();

    const { error } = await supabase.from("projects").insert({
      title,
      description,
      progress,
    });

    if (!error) {
      console.log("Project added");

      setTitle("");
      setDescription("");
      setProgress(0);

      fetchProjects();
    }
  }

  // DELETE
  async function deleteProject(id: string) {
    const confirmDelete = confirm("Delete this project?");
    if (!confirmDelete) return;

    await supabase.from("projects").delete().eq("id", id);
    fetchProjects();
  }

  // START EDIT
  function startEdit(project: any) {
    setEditingId(project.id);
    setEditTitle(project.title);
    setEditDescription(project.description);
    setEditProgress(project.progress);
  }

  // UPDATE
  async function updateProject() {
    if (!editingId) return;

    await supabase
      .from("projects")
      .update({
        title: editTitle,
        description: editDescription,
        progress: editProgress,
      })
      .eq("id", editingId);

    console.log("Updated");

    setEditingId(null);
    fetchProjects();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">Loading projects...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container-width py-10">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-green-800">
          Admin Projects Panel
        </h1>

        {/* EDIT FORM */}
        {editingId && (
          <div className="glass-card mt-6 mb-6 p-6">
            <h2 className="text-xl font-semibold">Edit Project</h2>

            <div className="mt-4 space-y-3">
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-xl border p-3"
              />

              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full rounded-xl border p-3"
              />

              <input
                type="number"
                value={editProgress}
                onChange={(e) => setEditProgress(Number(e.target.value))}
                className="w-full rounded-xl border p-3"
              />

              <div className="flex gap-3">
                <button
                  onClick={updateProject}
                  className="rounded-full bg-green-600 px-4 py-2 text-white"
                >
                  Save
                </button>

                <button
                  onClick={() => setEditingId(null)}
                  className="rounded-full border px-4 py-2"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CREATE FORM */}
        <form onSubmit={handleSubmit} className="glass-card mt-6 space-y-4 p-6">
          <input
            placeholder="Project Title"
            className="w-full rounded-xl border p-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="w-full rounded-xl border p-3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Progress %"
            className="w-full rounded-xl border p-3"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />

          <button className="rounded-full bg-green-700 px-4 py-2 text-white w-full">
            Add Project
          </button>
        </form>

        {/* LIST */}
        <div className="mt-10 space-y-4">
          {projects.length === 0 ? (
            <p className="text-sm text-slate-500">No projects found.</p>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                className="glass-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between"
              >
                {/* LEFT */}
                <div>
                  <h3 className="text-lg font-semibold text-green-800">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600">
                    {project.description}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Progress: {project.progress}%
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(project)}
                    className="rounded-full bg-blue-500 px-4 py-2 text-sm text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProject(project.id)}
                    className="rounded-full bg-red-500 px-4 py-2 text-sm text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
