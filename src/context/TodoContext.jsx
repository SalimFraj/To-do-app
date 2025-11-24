import React, { createContext, useEffect, useMemo, useReducer } from "react";


export const TodoContext = createContext();


const ACTIONS = {
LOAD: "load",
ADD: "add",
REMOVE: "remove",
TOGGLE: "toggle",
EDIT: "edit",
CLEAR_COMPLETED: "clear_completed",
SET_VIEW: "set_view",
};


function createInitial() {
try {
const raw = localStorage.getItem("tidy:app_state");
if (raw) return JSON.parse(raw);
} catch (e) {}
return {
tasks: [
{ id: 1, text: "Finish React assignment", done: false, createdAt: Date.now(), priority: "medium" },
{ id: 2, text: "Record demo video", done: false, createdAt: Date.now(), priority: "low" },
],
viewMode: "list", // 'list' or 'calendar'
};
}


function reducer(state, action) {
switch (action.type) {
case ACTIONS.LOAD:
return action.payload || createInitial();
case ACTIONS.ADD: {
const t = {
id: Date.now(),
text: action.payload.text,
done: false,
createdAt: Date.now(),
priority: action.payload.priority || "low",
dueDate: action.payload.dueDate || null,
notes: action.payload.notes || "",
};
return { ...state, tasks: [t, ...state.tasks] };
}
case ACTIONS.REMOVE:
return { ...state, tasks: state.tasks.filter((s) => s.id !== action.payload) };
case ACTIONS.TOGGLE:
return { ...state, tasks: state.tasks.map((s) => (s.id === action.payload ? { ...s, done: !s.done } : s)) };
case ACTIONS.EDIT:
return { ...state, tasks: state.tasks.map((s) => (s.id === action.payload.id ? { ...s, ...action.payload.updates } : s)) };
case ACTIONS.CLEAR_COMPLETED:
return { ...state, tasks: state.tasks.filter((s) => !s.done) };
case ACTIONS.SET_VIEW:
return { ...state, viewMode: action.payload };
default:
return state;
}
}


export function TodoProvider({ children }) {
const [state, dispatch] = useReducer(reducer, null, createInitial);


useEffect(() => {
try {
localStorage.setItem("tidy:app_state", JSON.stringify(state));
} catch (e) {}
}, [state]);


const value = useMemo(
() => ({
tasks: state.tasks,
viewMode: state.viewMode,
addTask: (payload) => dispatch({ type: ACTIONS.ADD, payload }),
removeTask: (id) => dispatch({ type: ACTIONS.REMOVE, payload: id }),
toggleDone: (id) => dispatch({ type: ACTIONS.TOGGLE, payload: id }),
editTask: (id, updates) => dispatch({ type: ACTIONS.EDIT, payload: { id, updates } }),
clearCompleted: () => dispatch({ type: ACTIONS.CLEAR_COMPLETED }),
setViewMode: (mode) => dispatch({ type: ACTIONS.SET_VIEW, payload: mode }),
}),
[state]
);


return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}