import React, { useEffect, useMemo, useState, useRef } from 'react'
import { HiDotsVertical } from 'react-icons/hi'
import { FiArrowUp } from 'react-icons/fi'

function ProjectCard({ title, projects, count, percentage = 5 }) {
    const [showMenu, setShowMenu] = useState(false)
    const [showProjectsModal, setShowProjectsModal] = useState(false)
    const menuRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false)
            }
        }
        if (showMenu) {
            document.addEventListener('mousedown', handleClickOutside)
            return () => document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [showMenu])

    const handleViewProjects = () => {
        setShowMenu(false)
        setShowProjectsModal(true)
    }

    return (
        <>
            <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-sm relative">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[10px] font-medium text-zinc-600">{title}</h3>
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="p-0.5 rounded-full hover:bg-zinc-100 transition-colors"
                        >
                            <HiDotsVertical className="text-zinc-400 text-xs" />
                        </button>
                        {showMenu && (
                            <div className="absolute right-0 top-8 w-40 bg-white rounded-lg shadow-lg border border-zinc-200 py-1 z-10">
                                <button
                                    onClick={handleViewProjects}
                                    className="w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50"
                                >
                                    View Projects
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <div className="mb-2">
                    <p className="text-2xl font-bold text-zinc-900">{count}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600">
                    <FiArrowUp className="text-[10px]" />
                    <span>{percentage}% Increased from last month</span>
                </div>
            </div>

            {showProjectsModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowProjectsModal(false)}>
                    <div className="bg-white rounded-xl p-6 w-96 shadow-xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4">{title}</h2>
                        <div className="space-y-3">
                            {projects.slice(0, 3).length === 0 ? (
                                <p className="text-zinc-500 text-center py-4">No projects found</p>
                            ) : (
                                projects.slice(0, 3).map(project => (
                                    <div key={project.id} className="p-4 rounded-lg border border-zinc-200">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <p className="font-medium text-zinc-900">{project.name}</p>
                                                {Array.isArray(project.groupTasks) && project.groupTasks.length > 0 && (
                                                    <p className="text-xs text-zinc-500 mt-1">
                                                        {project.groupTasks.map(gt => gt.name).join(', ')}
                                                    </p>
                                                )}
                                            </div>
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                project.status === 'completed'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : project.status === 'in-progress'
                                                    ? 'bg-amber-100 text-amber-700'
                                                    : 'bg-zinc-100 text-zinc-600'
                                            }`}>
                                                {project.status === 'in-progress' ? 'In Progress' : project.status === 'on-hold' ? 'On Hold' : 'Completed'}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setShowProjectsModal(false)}
                                className="px-4 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

const Project = ({ projects, loading, error, showCardsOnly = false, showCards = [] }) => {
    const grouped = useMemo(() => {
        const by = { all: [], completed: [], 'in-progress': [], 'on-hold': [] }
        if (projects && Array.isArray(projects)) {
            for (const p of projects) {
                by.all.push(p)
                if (p.status === 'completed') by.completed.push(p)
                else if (p.status === 'in-progress') by['in-progress'].push(p)
                else if (p.status === 'on-hold') by['on-hold'].push(p)
            }
        }
        return by
    }, [projects])

    const percentages = {
        total: 5,
        completed: 8,
        'in-progress': 10,
        'on-hold': 6
    }

    if (error) return <div className="text-red-600">Failed to load projects</div>

    if (showCardsOnly) {
        const cardConfig = {
            total: { title: 'Total Project', projects: grouped.all, count: grouped.all.length, percentage: percentages.total },
            completed: { title: 'Completed Projects', projects: grouped.completed, count: grouped.completed.length, percentage: percentages.completed },
            running: { title: 'Running Project', projects: grouped['in-progress'], count: grouped['in-progress'].length, percentage: percentages['in-progress'] },
            pending: { title: 'Pending projects', projects: grouped['on-hold'], count: grouped['on-hold'].length, percentage: percentages['on-hold'] },
        }

        return (
            <>
                {showCards.map(cardKey => {
                    const config = cardConfig[cardKey]
                    if (!config) return null
                    return (
                        <ProjectCard
                            key={cardKey}
                            title={config.title}
                            projects={config.projects}
                            count={config.count}
                            percentage={config.percentage}
                        />
                    )
                })}
                {loading && <div className="text-zinc-500">Loading…</div>}
            </>
        )
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProjectCard 
                    title="Total Project" 
                    projects={grouped.all} 
                    count={grouped.all.length}
                    percentage={percentages.total}
                />
                <ProjectCard 
                    title="Completed Projects" 
                    projects={grouped.completed} 
                    count={grouped.completed.length}
                    percentage={percentages.completed}
                />
                <ProjectCard 
                    title="Running Project" 
                    projects={grouped['in-progress']} 
                    count={grouped['in-progress'].length}
                    percentage={percentages['in-progress']}
                />
                <ProjectCard 
                    title="Pending projects" 
                    projects={grouped['on-hold']} 
                    count={grouped['on-hold'].length}
                    percentage={percentages['on-hold']}
                />
                {loading && <div className="col-span-2 text-zinc-500">Loading…</div>}
            </div>
        </div>
    )
}

export default Project
