import React from "react";
import { useSearchParams } from "react-router-dom";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";


export default function ToDo() {
const [params] = useSearchParams();
const search = params.get("search") || "";
const filter = params.get("filter") || "all";


return (
<section>
<h2>To-Do</h2>
<p>Manage your tasks: add, edit, complete, and filter. Tasks are saved to your browser.</p>


<div className="todo-area">
<TaskInput />
<TaskList initialFilter={filter} search={search} />
</div>
</section>
);
}