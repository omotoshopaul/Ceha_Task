import { AddBar } from './components/AddBar';
import { FilterTabs } from './components/FilterTabs';
import { Header } from './components/Header';
import { SummaryRow } from './components/SummaryRow';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { Toast } from './components/Toast';
import { TaskProvider } from './context/TaskContext';
import { useTasks } from './hooks/useTasks';

function TaskManagerShell() {
  const {
    formState,
    editingTask,
    openAddForm,
    closeForm,
    addTask,
    updateTask,
    toast,
    undoDelete,
    dismissToast,
  } = useTasks();

  function handleFormSubmit(taskData) {
    if (formState.mode === 'edit' && taskData.id) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
  }

  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#0a0a0a] text-[#f5f5f5] sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-10">
      <main className="relative flex min-h-[100dvh] w-full flex-col bg-[#141414] sm:min-h-[760px] sm:max-w-[480px] sm:rounded-[40px] sm:border sm:border-white/10 sm:shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Main scrollable content area */}
        <div className="flex flex-1 flex-col gap-5 px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-6 sm:gap-6 sm:px-7 sm:pt-8">
          <Header />
          <FilterTabs />

          <section aria-label="Task list" className="flex flex-1 flex-col gap-4">
            <TaskList />
            <SummaryRow />
          </section>
        </div>

        {/* Sticky bottom area: Toast + Add bar */}
        <div className="sticky bottom-0 z-20 mt-auto bg-[#141414]/95 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:rounded-b-[40px] sm:px-7 sm:pb-6">
          <Toast
            toast={toast}
            onUndo={undoDelete}
            onDismiss={dismissToast}
          />
          <AddBar onOpen={openAddForm} />
        </div>
      </main>

      <TaskForm
        isOpen={formState.isOpen}
        mode={formState.mode}
        initialTask={editingTask}
        onSubmit={handleFormSubmit}
        onClose={closeForm}
      />
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <TaskManagerShell />
    </TaskProvider>
  );
}
