"use client";

import { useMemo, useState } from "react";

type Status = "todo" | "in_progress" | "waiting" | "done";
type WaitingReason = "waiting_human" | "blocked" | "in_review" | "waiting_external" | null;
type View = "board" | "agents" | "notebooks" | "documents" | "settings";

type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
  waitingReason: WaitingReason;
  priority: "Low" | "Medium" | "High";
  assignee: string;
  due: string;
  tags: string[];
  progressLabel: string;
  output: string;
};

type Agent = {
  id: string;
  name: string;
  role: string;
  status: "idle" | "running" | "waiting";
  tasksOpen: number;
  specialty: string;
  color: string;
};

const agents: Agent[] = [
  {
    id: "duy-ai",
    name: "DUY A.I",
    role: "Operations lead",
    status: "running",
    tasksOpen: 4,
    specialty: "Ops / reporting / workflows",
    color: "from-orange-500 to-amber-400",
  },
  {
    id: "nghien-fake",
    name: "Nghien Fake",
    role: "Research analyst",
    status: "idle",
    tasksOpen: 2,
    specialty: "Research / market scan",
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    id: "khoe-quan",
    name: "Khoe Quán",
    role: "Marketing specialist",
    status: "waiting",
    tasksOpen: 3,
    specialty: "Local SEO / social content",
    color: "from-sky-500 to-cyan-400",
  },
  {
    id: "romhub",
    name: "ROMhub",
    role: "Builder agent",
    status: "running",
    tasksOpen: 5,
    specialty: "Frontend / landing pages / code",
    color: "from-emerald-500 to-lime-400",
  },
];

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Phân tích review khách hàng trên Maps, FB, CRM",
    description:
      "Tổng hợp insight theo nhóm cảm xúc, pain points và đề xuất nội dung phản hồi cho team CSKH.",
    status: "todo",
    waitingReason: null,
    priority: "High",
    assignee: "Nghien Fake",
    due: "Today, 18:00",
    tags: ["Research", "CRM"],
    progressLabel: "Ready to run",
    output: "Insight report + 5 action items",
  },
  {
    id: "task-2",
    title: "Keyword research cho FB local SEO",
    description:
      "Tạo bộ keyword theo intent: tìm quán, review, địa điểm gần tôi, CTA cho ads và organic post.",
    status: "todo",
    waitingReason: null,
    priority: "Medium",
    assignee: "Khoe Quán",
    due: "Tomorrow",
    tags: ["SEO", "Content"],
    progressLabel: "Not started",
    output: "Keyword cluster sheet",
  },
  {
    id: "task-3",
    title: "Check server và lặp báo cáo tình trạng trong 24h qua",
    description:
      "Kiểm tra CPU, RAM, disk, restart events và synthesize thành một status report ngắn cho owner.",
    status: "in_progress",
    waitingReason: null,
    priority: "High",
    assignee: "DUY A.I",
    due: "Today, 12:30",
    tags: ["Ops", "Recurring"],
    progressLabel: "Collecting system metrics",
    output: "Health report + risk summary",
  },
  {
    id: "task-4",
    title: "Code landing page cho menu mới",
    description:
      "Build landing page theo visual mới, section menu nổi bật, CTA booking và responsive mobile.",
    status: "in_progress",
    waitingReason: null,
    priority: "High",
    assignee: "ROMhub",
    due: "Friday",
    tags: ["Code", "UI"],
    progressLabel: "Building hero and menu sections",
    output: "Responsive landing page",
  },
  {
    id: "task-5",
    title: "Chốt copy review phản hồi khách VIP",
    description:
      "Cần duyệt ngôn từ trước khi xuất bản phản hồi chính thức trên Google Maps.",
    status: "waiting",
    waitingReason: "in_review",
    priority: "Medium",
    assignee: "Khoe Quán",
    due: "Today",
    tags: ["Review", "Brand"],
    progressLabel: "Awaiting approval",
    output: "Approved response copy",
  },
  {
    id: "task-6",
    title: "Thiếu access token để sync CRM automation",
    description:
      "Agent đã setup xong flow nhưng thiếu token từ bên thứ ba để hoàn tất push event.",
    status: "waiting",
    waitingReason: "blocked",
    priority: "High",
    assignee: "DUY A.I",
    due: "Blocked",
    tags: ["Blocked", "Automation"],
    progressLabel: "Needs credentials",
    output: "CRM sync enabled",
  },
  {
    id: "task-7",
    title: "Recap tuần trước và gửi owner",
    description:
      "Tạo bản recap ngắn gồm tiến độ, rủi ro và 3 ưu tiên tuần này.",
    status: "done",
    waitingReason: null,
    priority: "Low",
    assignee: "DUY A.I",
    due: "Completed",
    tags: ["Report"],
    progressLabel: "Delivered",
    output: "Weekly summary sent",
  },
];

const columns: { key: Status; title: string; accent: string }[] = [
  { key: "todo", title: "To Do", accent: "bg-slate-500" },
  { key: "in_progress", title: "In Progress", accent: "bg-orange-500" },
  { key: "waiting", title: "Waiting", accent: "bg-violet-500" },
  { key: "done", title: "Done", accent: "bg-emerald-500" },
];

const waitingLabelMap: Record<Exclude<WaitingReason, null>, string> = {
  waiting_human: "Needs input",
  blocked: "Blocked",
  in_review: "In review",
  waiting_external: "Waiting external",
};

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTaskId, setSelectedTaskId] = useState(initialTasks[2].id);
  const [view, setView] = useState<View>("board");
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState(agents[0].name);
  const [newTaskPriority, setNewTaskPriority] = useState<Task["priority"]>("Medium");

  const selectedTask = tasks.find((task) => task.id === selectedTaskId) ?? tasks[0];

  const metrics = useMemo(() => {
    const todo = tasks.filter((task) => task.status === "todo").length;
    const running = tasks.filter((task) => task.status === "in_progress").length;
    const waiting = tasks.filter((task) => task.status === "waiting").length;
    const done = tasks.filter((task) => task.status === "done").length;

    return { todo, running, waiting, done };
  }, [tasks]);

  const moveTask = (taskId: string, status: Status) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status,
              waitingReason:
                status === "waiting"
                  ? task.waitingReason ?? "waiting_human"
                  : null,
              progressLabel:
                status === "todo"
                  ? "Ready to run"
                  : status === "in_progress"
                    ? "Execution in progress"
                    : status === "waiting"
                      ? "Waiting for next action"
                      : "Completed successfully",
            }
          : task,
      ),
    );
  };

  const cycleWaitingReason = (taskId: string) => {
    const reasons: Exclude<WaitingReason, null>[] = [
      "waiting_human",
      "blocked",
      "in_review",
      "waiting_external",
    ];

    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;
        const currentIndex = reasons.indexOf(task.waitingReason ?? "waiting_human");
        return {
          ...task,
          status: "waiting",
          waitingReason: reasons[(currentIndex + 1) % reasons.length],
          progressLabel: "Waiting for next action",
        };
      }),
    );
  };

  const createTask = () => {
    if (!newTaskTitle.trim()) return;

    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      description: "New task created from the MVP board. You can edit details in the next iteration.",
      status: "todo",
      waitingReason: null,
      priority: newTaskPriority,
      assignee: newTaskAssignee,
      due: "No due date",
      tags: ["New"],
      progressLabel: "Ready to run",
      output: "Pending output",
    };

    setTasks((current) => [task, ...current]);
    setSelectedTaskId(task.id);
    setNewTaskTitle("");
    setNewTaskPriority("Medium");
    setNewTaskAssignee(agents[0].name);
    setNewTaskOpen(false);
    setView("board");
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-[270px] flex-col border-r border-white/10 bg-[#0f172d] px-5 py-6 lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 text-lg font-bold text-slate-950">
                #
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-white/45">Clawtask</p>
                <h1 className="text-xl font-semibold">task</h1>
              </div>
            </div>

            <nav className="mt-8 space-y-2">
              {[
                ["Dashboard", "board"],
                ["Tasks", "board"],
                ["Agents", "agents"],
                ["Notebooks", "notebooks"],
                ["Documents", "documents"],
                ["Settings", "settings"],
              ].map(([label, linkedView]) => {
                const active = view === linkedView;
                return (
                  <button
                    key={label}
                    onClick={() => setView(linkedView as View)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                      active ? "bg-white text-slate-950" : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    <span className="font-medium">{label}</span>
                    <span className={`h-2 w-2 rounded-full ${active ? "bg-orange-500" : "bg-white/20"}`} />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white/85">Agents</h2>
              <button
                onClick={() => setView("agents")}
                className="text-xs text-orange-300 transition hover:text-orange-200"
              >
                Manage
              </button>
            </div>
            <div className="space-y-3">
              {agents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => {
                    const candidate = tasks.find((task) => task.assignee === agent.name);
                    if (candidate) setSelectedTaskId(candidate.id);
                    setView("board");
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl bg-white/5 px-3 py-3 text-left hover:bg-white/10"
                >
                  <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${agent.color}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{agent.name}</p>
                    <p className="truncate text-xs text-white/45">{agent.role}</p>
                  </div>
                  <StatusPill label={agent.status} tone={agent.status} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto rounded-3xl border border-orange-400/20 bg-gradient-to-br from-orange-500/10 to-pink-500/10 p-4 text-sm text-white/75">
            <p className="font-semibold text-white">Recurring tasks</p>
            <p className="mt-2 leading-6">
              3 schedules active · next run in 2h 14m · last report delivered successfully.
            </p>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-white/10 bg-[#0c1327]/95 px-4 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-sm text-white/45">Multi-agent work operating system</p>
                <h2 className="text-2xl font-semibold tracking-tight">Clawtask MVP Board</h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {[
                  { label: "To do", value: metrics.todo },
                  { label: "Running", value: metrics.running },
                  { label: "Waiting", value: metrics.waiting },
                  { label: "Done", value: metrics.done },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">{item.label}</p>
                    <p className="mt-1 text-xl font-semibold">{item.value}</p>
                  </div>
                ))}

                <button
                  onClick={() => setNewTaskOpen((value) => !value)}
                  className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:bg-orange-100"
                >
                  + New task
                </button>
              </div>
            </div>

            {newTaskOpen ? (
              <div className="mt-4 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-[1.8fr_1fr_1fr_auto]">
                <input
                  value={newTaskTitle}
                  onChange={(event) => setNewTaskTitle(event.target.value)}
                  placeholder="Task title..."
                  className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm outline-none placeholder:text-white/25 focus:border-orange-300"
                />
                <select
                  value={newTaskAssignee}
                  onChange={(event) => setNewTaskAssignee(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm outline-none"
                >
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.name}>
                      {agent.name}
                    </option>
                  ))}
                </select>
                <select
                  value={newTaskPriority}
                  onChange={(event) => setNewTaskPriority(event.target.value as Task["priority"])}
                  className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm outline-none"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
                <button
                  onClick={createTask}
                  className="rounded-2xl bg-orange-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300"
                >
                  Create
                </button>
              </div>
            ) : null}
          </header>

          <div className="grid min-h-0 flex-1 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="min-w-0 p-4 lg:p-8">
              {view === "board" ? (
                <div className="grid gap-5 xl:grid-cols-4">
                  {columns.map((column) => {
                    const tasksInColumn = tasks.filter((task) => task.status === column.key);
                    return (
                      <div key={column.key} className="rounded-[28px] border border-white/10 bg-white/5 p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className={`h-3 w-3 rounded-full ${column.accent}`} />
                            <h3 className="font-semibold">{column.title}</h3>
                          </div>
                          <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/55">
                            {tasksInColumn.length}
                          </span>
                        </div>

                        <div className="space-y-4">
                          {tasksInColumn.map((task) => (
                            <button
                              key={task.id}
                              onClick={() => setSelectedTaskId(task.id)}
                              className={`w-full rounded-[24px] border p-4 text-left transition ${
                                selectedTaskId === task.id
                                  ? "border-orange-300/70 bg-orange-400/10 shadow-[0_0_0_1px_rgba(251,146,60,.24)]"
                                  : "border-white/8 bg-[#121a31] hover:border-white/20 hover:bg-[#16203a]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <p className="line-clamp-2 font-medium leading-6 text-white">{task.title}</p>
                                <PriorityBadge priority={task.priority} />
                              </div>

                              <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/55">{task.description}</p>

                              <div className="mt-4 flex flex-wrap gap-2">
                                {task.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/60"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <div className="mt-4 flex items-center justify-between text-sm text-white/50">
                                <span>{task.assignee}</span>
                                <span>{task.due}</span>
                              </div>

                              <div className="mt-4 flex items-center justify-between gap-3">
                                <div className="text-xs text-orange-200/90">{task.progressLabel}</div>
                                {task.waitingReason ? (
                                  <StatusPill label={waitingLabelMap[task.waitingReason]} tone="waiting" />
                                ) : (
                                  <StatusPill
                                    label={
                                      task.status === "todo"
                                        ? "Idle"
                                        : task.status === "in_progress"
                                          ? "Running"
                                          : "Done"
                                    }
                                    tone={task.status === "in_progress" ? "running" : task.status === "done" ? "done" : "idle"}
                                  />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : view === "agents" ? (
                <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
                  {agents.map((agent) => (
                    <div key={agent.id} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                      <div className="flex items-center gap-4">
                        <div className={`h-14 w-14 rounded-3xl bg-gradient-to-br ${agent.color}`} />
                        <div>
                          <h3 className="text-lg font-semibold">{agent.name}</h3>
                          <p className="text-sm text-white/50">{agent.role}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-white/65">{agent.specialty}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <StatusPill label={agent.status} tone={agent.status} />
                        <span className="text-sm text-white/55">{agent.tasksOpen} open tasks</span>
                      </div>
                      <button
                        onClick={() => {
                          const candidate = tasks.find((task) => task.assignee === agent.name);
                          if (candidate) {
                            setSelectedTaskId(candidate.id);
                            setView("board");
                          }
                        }}
                        className="mt-5 w-full rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm font-medium transition hover:bg-[#17223f]"
                      >
                        Open assigned tasks
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[32px] border border-dashed border-white/15 bg-white/5 p-10 text-center">
                  <p className="text-sm uppercase tracking-[0.28em] text-white/35">{view}</p>
                  <h3 className="mt-3 text-2xl font-semibold">Module placeholder</h3>
                  <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/55">
                    This MVP focuses on the board, task detail and agent management flow first. Notebooks,
                    documents and settings screens are scaffolded as placeholders for the next iteration.
                  </p>
                </div>
              )}
            </section>

            <aside className="border-t border-white/10 bg-[#0d152a] p-4 xl:border-t-0 xl:border-l xl:p-6">
              <div className="rounded-[30px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/35">Task detail</p>
                    <h3 className="mt-2 text-xl font-semibold leading-8">{selectedTask.title}</h3>
                  </div>
                  <PriorityBadge priority={selectedTask.priority} />
                </div>

                <p className="mt-4 text-sm leading-7 text-white/65">{selectedTask.description}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <InfoCard label="Assignee" value={selectedTask.assignee} />
                  <InfoCard label="Due" value={selectedTask.due} />
                  <InfoCard label="Expected output" value={selectedTask.output} />
                  <InfoCard label="Progress" value={selectedTask.progressLabel} />
                </div>

                <div className="mt-5 rounded-3xl border border-orange-300/20 bg-orange-500/10 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-orange-200/70">Execution state</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <StatusPill
                      label={
                        selectedTask.status === "todo"
                          ? "Idle"
                          : selectedTask.status === "in_progress"
                            ? "Running"
                            : selectedTask.status === "waiting"
                              ? waitingLabelMap[selectedTask.waitingReason ?? "waiting_human"]
                              : "Done"
                      }
                      tone={
                        selectedTask.status === "todo"
                          ? "idle"
                          : selectedTask.status === "in_progress"
                            ? "running"
                            : selectedTask.status === "waiting"
                              ? "waiting"
                              : "done"
                      }
                    />
                    <span className="text-sm text-orange-100/80">Run #14 · Started 18m ago · Optimistic local state</span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/35">Quick actions</p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => moveTask(selectedTask.id, "todo")}
                      className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm font-medium hover:bg-[#17223f]"
                    >
                      Move to To Do
                    </button>
                    <button
                      onClick={() => moveTask(selectedTask.id, "in_progress")}
                      className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm font-medium hover:bg-[#17223f]"
                    >
                      Start / Resume
                    </button>
                    <button
                      onClick={() => moveTask(selectedTask.id, "waiting")}
                      className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm font-medium hover:bg-[#17223f]"
                    >
                      Move to Waiting
                    </button>
                    <button
                      onClick={() => moveTask(selectedTask.id, "done")}
                      className="rounded-2xl border border-white/10 bg-[#121a31] px-4 py-3 text-sm font-medium hover:bg-[#17223f]"
                    >
                      Mark Done
                    </button>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-[#121a31] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">Waiting reason</p>
                      <p className="mt-1 text-sm text-white/50">
                        Useful when the task needs human input, review or external dependency.
                      </p>
                    </div>
                    <button
                      onClick={() => cycleWaitingReason(selectedTask.id)}
                      className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-orange-100"
                    >
                      Cycle reason
                    </button>
                  </div>
                  <p className="mt-4 text-sm text-orange-200">
                    {selectedTask.waitingReason ? waitingLabelMap[selectedTask.waitingReason] : "No waiting reason set"}
                  </p>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-[#121a31] p-4">
                  <p className="text-sm font-semibold">Activity timeline</p>
                  <div className="mt-4 space-y-4 text-sm text-white/65">
                    <TimelineItem title="Task created" meta="by Ducy · 2h ago" />
                    <TimelineItem title={`Assigned to ${selectedTask.assignee}`} meta="system update · 1h 42m ago" />
                    <TimelineItem title={selectedTask.progressLabel} meta="run event · 18m ago" />
                    {selectedTask.status === "waiting" ? (
                      <TimelineItem
                        title={`Waiting: ${waitingLabelMap[selectedTask.waitingReason ?? "waiting_human"]}`}
                        meta="handoff state"
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: Task["priority"] }) {
  const styles = {
    Low: "bg-slate-500/20 text-slate-200 border-slate-300/10",
    Medium: "bg-sky-500/20 text-sky-200 border-sky-300/10",
    High: "bg-orange-500/20 text-orange-100 border-orange-300/10",
  } as const;

  return <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles[priority]}`}>{priority}</span>;
}

function StatusPill({ label, tone }: { label: string; tone: "idle" | "running" | "waiting" | "done" }) {
  const styles = {
    idle: "bg-slate-500/15 text-slate-200",
    running: "bg-orange-500/15 text-orange-100",
    waiting: "bg-violet-500/15 text-violet-100",
    done: "bg-emerald-500/15 text-emerald-100",
  } as const;

  return <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${styles[tone]}`}>{label}</span>;
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121a31] p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-white/35">{label}</p>
      <p className="mt-2 text-sm leading-6 text-white/80">{value}</p>
    </div>
  );
}

function TimelineItem({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex gap-3">
      <div className="mt-2 h-2.5 w-2.5 rounded-full bg-orange-400" />
      <div>
        <p className="font-medium text-white">{title}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{meta}</p>
      </div>
    </div>
  );
}
