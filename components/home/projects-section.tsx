"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ProjectsSection() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    setProjects(data || []);
  }

  return (
    <section className="pb-24">
      <div className="container-width">
        <h2 className="mb-10 text-3xl font-bold">Featured Projects</h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className="glass-card p-6">
              <h3 className="text-xl font-semibold text-green-800">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                {project.description}
              </p>

              <div className="mt-6">
                <div className="h-2 w-full rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-green-700"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {project.progress}% Completed
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
