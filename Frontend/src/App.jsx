import { useMemo, useState } from "react";
import PageContainer from "./components/layout/PageContainer";
import Header from "./components/layout/Header";
import StatsCards from "./components/layout/StatsCards";
import { useTasks } from "./hooks/useTasks";
import TaskBoard from "./components/board/TaskBoard";
import TaskForm from "./components/form/TaskForm";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    sort: "newest",
  });
  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const debouncedSearch = useDebounce(search, 350);

  const queryFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch],
  );

  const { tasks, setTasks, loading } = useTasks(queryFilters);

  const stats = useMemo(() => {
    return tasks.reduce(
      (acc, t) => {
        acc.total++;
        acc[t.status]++;
        return acc;
      },
      { total: 0, todo: 0, "in-progress": 0, done: 0 },
    );
  }, [tasks]);

  return (
    <PageContainer>
      <Header />

      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[370px_minmax(0,1fr)]">
        <aside className="w-full lg:sticky lg:top-6">
          <TaskForm
            key={editingTask?._id || "new-task"}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
            setTasks={setTasks}
          />
        </aside>

        <main className="min-w-0 w-full">
          <TaskBoard
            tasks={tasks}
            setTasks={setTasks}
            loading={loading}
            filters={filters}
            setFilters={setFilters}
            search={search}
            setSearch={setSearch}
            onEdit={(task) => {
              setEditingTask(task);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </main>
      </div>
    </PageContainer>
  );
}

export default App;
