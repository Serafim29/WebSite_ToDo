import React, { useEffect, useState, useMemo } from 'react'
import { HiDotsVertical } from 'react-icons/hi'
import { MdEdit, MdDelete, MdAdd } from 'react-icons/md'
import { FiSearch } from 'react-icons/fi'

const API_URL = 'http://localhost:3000'
const TASKS_URL = `${API_URL}/tasks`
const GROUPS_URL = `${API_URL}/taskGroups`

export default function Tasks() {
    const [tasks, setTasks] = useState([])
    const [taskGroups, setTaskGroups] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [selectedGroup, setSelectedGroup] = useState(null) // null = all groups
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('all') // 'all', 'completed', 'in-progress'
    const [showAddTaskModal, setShowAddTaskModal] = useState(false)
    const [showEditTaskModal, setShowEditTaskModal] = useState(false)
    const [showDeleteTaskModal, setShowDeleteTaskModal] = useState(false)
    const [showGroupModal, setShowGroupModal] = useState(false)
    const [groupModalMode, setGroupModalMode] = useState('create') // 'create' or 'edit'
    const [selectedTask, setSelectedTask] = useState(null)
    const [newTask, setNewTask] = useState({ title: '', description: '', status: 'in-progress', groupId: '' })
    const [newGroup, setNewGroup] = useState({ name: '' })
    const [editingGroup, setEditingGroup] = useState(null)

    // Load tasks and groups
    useEffect(() => {
        // Fetch tasks and task groups from mock API
        setLoading(true)
        Promise.all([
            fetch(TASKS_URL).then(response => response.json()),
            fetch(GROUPS_URL).then(response => response.json())
        ])
            .then(([tasksData, groupsData]) => {
                console.log('Fetched tasks:', tasksData)
                console.log('Fetched task groups:', groupsData)
                setTasks(Array.isArray(tasksData) ? tasksData : [])
                setTaskGroups(Array.isArray(groupsData) ? groupsData : [])
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching tasks and task groups:', error)
                setLoading(false)
            })
    }, [])

    const reload = () => {
        // Reload tasks and task groups from mock API
        setLoading(true)
        Promise.all([
            fetch(TASKS_URL).then(response => response.json()),
            fetch(GROUPS_URL).then(response => response.json())
        ])
            .then(([tasksData, groupsData]) => {
                console.log('Fetched tasks:', tasksData)
                console.log('Fetched task groups:', groupsData)
                setTasks(Array.isArray(tasksData) ? tasksData : [])
                setTaskGroups(Array.isArray(groupsData) ? groupsData : [])
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching tasks and task groups:', error)
                setLoading(false)
            })
    }

    // Filter tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            // Group filter
            if (selectedGroup && task.groupId?.toString() !== selectedGroup.toString()) return false
            
            // Status filter
            if (statusFilter !== 'all' && task.status !== statusFilter) return false
            
            // Search filter
            if (searchQuery) {
                const query = searchQuery.toLowerCase()
                const matchesTitle = task.title?.toLowerCase().includes(query)
                const matchesDescription = task.description?.toLowerCase().includes(query)
                const matchesStatus = task.status?.toLowerCase().includes(query)
                if (!matchesTitle && !matchesDescription && !matchesStatus) return false
            }
            
            return true
        })
    }, [tasks, selectedGroup, statusFilter, searchQuery])

    const getGroupName = (task) => {
        // First try to get from nested group object
        if (task.group && task.group.name) {
            return task.group.name
        }
        // Fallback to finding by groupId
        const group = taskGroups.find(g => g.id.toString() === task.groupId?.toString())
        return group ? group.name : 'Unknown Group'
    }

    // Task CRUD
    const createTask = async () => {
        if (!newTask.title.trim() || !newTask.groupId) return
        const selectedGroup = taskGroups.find(g => g.id.toString() === newTask.groupId.toString())
        if (!selectedGroup) return
        
        await fetch(TASKS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: newTask.title,
                description: newTask.description,
                status: newTask.status,
                groupId: newTask.groupId.toString(),
                group: {
                    id: selectedGroup.id.toString(),
                    name: selectedGroup.name
                }
            })
        })
        setNewTask({ title: '', description: '', status: 'in-progress', groupId: '' })
        setShowAddTaskModal(false)
        reload()
    }

    const updateTask = async () => {
        if (!selectedTask || !newTask.title.trim()) return
        const selectedGroup = taskGroups.find(g => g.id.toString() === newTask.groupId.toString())
        if (!selectedGroup) return
        
        await fetch(`${TASKS_URL}/${selectedTask.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: newTask.title,
                description: newTask.description,
                status: newTask.status,
                groupId: newTask.groupId.toString(),
                group: {
                    id: selectedGroup.id.toString(),
                    name: selectedGroup.name
                }
            })
        })
        setSelectedTask(null)
        setNewTask({ title: '', description: '', status: 'in-progress', groupId: '' })
        setShowEditTaskModal(false)
        reload()
    }

    const deleteTask = async () => {
        if (!selectedTask) return
        await fetch(`${TASKS_URL}/${selectedTask.id}`, { method: 'DELETE' })
        setSelectedTask(null)
        setShowDeleteTaskModal(false)
        reload()
    }

    // Group CRUD
    const createGroup = async () => {
        if (!newGroup.name.trim()) return
        await fetch(GROUPS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newGroup)
        })
        setNewGroup({ name: '' })
        setShowGroupModal(false)
        reload()
    }

    const updateGroup = async () => {
        if (!editingGroup || !newGroup.name.trim()) return
        // Update the group
        await fetch(`${GROUPS_URL}/${editingGroup.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newGroup)
        })
        // Update all tasks that have this group nested
        const groupTasks = tasks.filter(t => t.groupId?.toString() === editingGroup.id.toString())
        await Promise.all(groupTasks.map(task => 
            fetch(`${TASKS_URL}/${task.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    group: {
                        id: editingGroup.id.toString(),
                        name: newGroup.name
                    }
                })
            })
        ))
        setEditingGroup(null)
        setNewGroup({ name: '' })
        setShowGroupModal(false)
        reload()
    }

    const deleteGroup = async (groupId) => {
        if (!window.confirm('Are you sure? This will also delete all tasks in this group.')) return
        // Delete all tasks in this group first
        const groupTasks = tasks.filter(t => t.groupId?.toString() === groupId.toString())
        await Promise.all(groupTasks.map(task => 
            fetch(`${TASKS_URL}/${task.id}`, { method: 'DELETE' })
        ))
        // Delete the group
        await fetch(`${GROUPS_URL}/${groupId}`, { method: 'DELETE' })
        reload()
    }

    const openEditTask = (task) => {
        setSelectedTask(task)
        setNewTask({
            title: task.title,
            description: task.description || '',
            status: task.status,
            groupId: task.groupId.toString()
        })
        setShowEditTaskModal(true)
    }

    const openEditGroup = (group) => {
        setEditingGroup(group)
        setNewGroup({ name: group.name })
        setGroupModalMode('edit')
        setShowGroupModal(true)
    }

    if (loading) return <div className="text-zinc-500">Loading...</div>
    if (error) return <div className="text-red-600">Error loading data</div>

    return (
        <div className="space-y-6">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-zinc-900">Task Groups</h3>
                    <button
                        onClick={() => {
                            setGroupModalMode('create')
                            setNewGroup({ name: '' })
                            setShowGroupModal(true)
                        }}
                        className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition-colors"
                    >
                        + Add Task Group
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {taskGroups.map(group => {
                        const groupTasks = tasks.filter(t => t.groupId?.toString() === group.id.toString())
                        return (
                            <div key={group.id} className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-zinc-900">{group.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => openEditGroup(group)}
                                            className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-600"
                                        >
                                            <MdEdit />
                                        </button>
                                        <button
                                            onClick={() => deleteGroup(group.id)}
                                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"
                                        >
                                            <MdDelete />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-sm text-zinc-500 mb-3">
                                    {groupTasks.length} task{groupTasks.length !== 1 ? 's' : ''}
                                </p>
                                <button
                                    onClick={() => setSelectedGroup(group.id.toString())}
                                    className="w-full px-4 py-2 rounded-lg border border-violet-600 text-violet-600 hover:bg-violet-50 transition-colors"
                                >
                                    View Tasks
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
            
            {/* Filters */}
            <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search by name, description, or status..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-zinc-200 outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    {/* Group Filter */}
                    <select
                        value={selectedGroup || ''}
                        onChange={(e) => setSelectedGroup(e.target.value || null)}
                        className="px-4 py-2 rounded-lg border border-zinc-200 outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        <option value="">All Groups</option>
                        {taskGroups.map(group => (
                            <option key={group.id} value={group.id.toString()}>{group.name}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 rounded-lg border border-zinc-200 outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        <option value="all">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="in-progress">In Progress</option>
                    </select>
                </div>
            </div>

            

            {/* Tasks Section */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-zinc-900">
                        {selectedGroup ? `Tasks in ${taskGroups.find(g => g.id.toString() === selectedGroup.toString())?.name || 'Selected Group'}` : 'All Tasks'}
                    </h3>
                    <button
                        onClick={() => {
                            setSelectedTask(null)
                            setNewTask({ title: '', description: '', status: 'in-progress', groupId: taskGroups[0]?.id?.toString() || '' })
                            setShowAddTaskModal(true)
                        }}
                        className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition-colors flex items-center gap-2"
                    >
                        <MdAdd />
                        <span>Add Task</span>
                    </button>
                </div>

                <div className="space-y-3">
                    {filteredTasks.length === 0 ? (
                        <div className="bg-white rounded-xl border border-zinc-200 p-8 text-center text-zinc-500">
                            No tasks found
                        </div>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="font-medium text-zinc-900">{task.title}</h4>
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                task.status === 'completed' 
                                                    ? 'bg-emerald-100 text-emerald-700' 
                                                    : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                {task.status === 'completed' ? 'Completed' : 'In Progress'}
                                            </span>
                                        </div>
                                        {task.description && (
                                            <p className="text-sm text-zinc-600 mb-2">{task.description}</p>
                                        )}
                                        <p className="text-xs text-zinc-500">Group: {getGroupName(task)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => openEditTask(task)}
                                            className="p-2 rounded-lg hover:bg-zinc-100 text-zinc-600"
                                        >
                                            <MdEdit />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSelectedTask(task)
                                                setShowDeleteTaskModal(true)
                                            }}
                                            className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                                        >
                                            <MdDelete />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Add Task Modal */}
            {showAddTaskModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAddTaskModal(false)}>
                    <div className="bg-white rounded-xl p-6 w-96 shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4">Add Task</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Description</label>
                                <textarea
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                    rows="3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Status</label>
                                <select
                                    value={newTask.status}
                                    onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                >
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Task Group</label>
                                    <select
                                        value={newTask.groupId}
                                        onChange={(e) => setNewTask({ ...newTask, groupId: e.target.value })}
                                        className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                    >
                                        <option value="">Select a group</option>
                                        {taskGroups.map(group => (
                                            <option key={group.id} value={group.id.toString()}>{group.name}</option>
                                        ))}
                                    </select>
                            </div>
                        </div>
                        <div className="flex gap-2 justify-end mt-6">
                            <button
                                onClick={() => setShowAddTaskModal(false)}
                                className="px-4 py-2 rounded-lg text-zinc-600 hover:bg-zinc-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={createTask}
                                className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700"
                            >
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Task Modal */}
            {showEditTaskModal && selectedTask && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowEditTaskModal(false)}>
                    <div className="bg-white rounded-xl p-6 w-96 shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4">Edit Task</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Description</label>
                                <textarea
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                    rows="3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Status</label>
                                <select
                                    value={newTask.status}
                                    onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                >
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 mb-1">Task Group</label>
                                <select
                                    value={newTask.groupId}
                                    onChange={(e) => setNewTask({ ...newTask, groupId: e.target.value })}
                                    className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                >
                                    {taskGroups.map(group => (
                                        <option key={group.id} value={group.id.toString()}>{group.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-2 justify-end mt-6">
                            <button
                                onClick={() => setShowEditTaskModal(false)}
                                className="px-4 py-2 rounded-lg text-zinc-600 hover:bg-zinc-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={updateTask}
                                className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Task Modal */}
            {showDeleteTaskModal && selectedTask && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowDeleteTaskModal(false)}>
                    <div className="bg-white rounded-xl p-6 w-96 shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4">Delete Task</h2>
                        <p className="text-zinc-600 mb-6">Are you sure you want to delete "{selectedTask.title}"?</p>
                        <div className="flex gap-2 justify-end">
                            <button
                                onClick={() => setShowDeleteTaskModal(false)}
                                className="px-4 py-2 rounded-lg text-zinc-600 hover:bg-zinc-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={deleteTask}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Group Modal (Create/Edit) */}
            {showGroupModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowGroupModal(false)}>
                    <div className="bg-white rounded-xl p-6 w-96 shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4">
                            {groupModalMode === 'create' ? 'Create Task Group' : 'Edit Task Group'}
                        </h2>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-1">Group Name</label>
                            <input
                                type="text"
                                value={newGroup.name}
                                onChange={(e) => setNewGroup({ name: e.target.value })}
                                className="w-full rounded-lg border border-zinc-200 px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
                                autoFocus
                            />
                        </div>
                        <div className="flex gap-2 justify-end mt-6">
                            <button
                                onClick={() => setShowGroupModal(false)}
                                className="px-4 py-2 rounded-lg text-zinc-600 hover:bg-zinc-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={groupModalMode === 'create' ? createGroup : updateGroup}
                                className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700"
                            >
                                {groupModalMode === 'create' ? 'Create' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
