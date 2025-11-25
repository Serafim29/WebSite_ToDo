import React from 'react'
import { FiSearch } from 'react-icons/fi'; 
import { useLocation } from 'react-router-dom'

function Navbar() {
    const location = useLocation()
    const path = location.pathname.replace(/^\/+/, '') || 'dashboard'
    const title = path.split('/')[0].replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    return (
        <nav className="sticky top-0 z-10 ">
            <div className="px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold text-zinc-900">{title}</h1>
                    <p className="text-sm text-zinc-500">Monitor all of your projects and tasks here</p>
                </div>
                <div className="w-full max-w-md">
                    <div className="flex items-center gap-2 rounded-xl border border-zinc-100 bg-zinc-100 px-3 py-2 shadow-sm">
                        <FiSearch className="text-zinc-400"></FiSearch>
                        <input
                            type="text"
                            placeholder="Search anything"
                            className="w-full outline-none bg-transparent text-zinc-700 placeholder:text-zinc-400"
                        />
                        <div className="hidden sm:flex items-center gap-1 text-xs text-zinc-500">
                            <kbd className="rounded-md border border-zinc-300 bg-white-100 px-1.5 py-0.5">⌘</kbd>
                            <kbd className="rounded-md border border-zinc-300 bg-white-100 px-1.5 py-0.5">K</kbd>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}
export default Navbar