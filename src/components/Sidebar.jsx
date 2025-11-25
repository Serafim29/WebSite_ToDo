import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { TbLayoutDashboardFilled } from 'react-icons/tb'
import { GoTasklist } from 'react-icons/go';
import { BiCalendar } from 'react-icons/bi';
import { MdOutlineCalendarMonth } from 'react-icons/md'; 
import { AiOutlineSetting } from 'react-icons/ai';
import { LuHandHelping } from 'react-icons/lu';
import { AiOutlineFundProjectionScreen } from 'react-icons/ai';

function Sidebar() {
    const linkClass = ({ isActive }) =>
        `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
            isActive
                ? 'bg-violet-50 text-violet-700'
                : 'text-zinc-600 hover:bg-violet-50 hover:text-violet-700'
        }`

    return (
        <aside className="h-full flex flex-col bg-zinc-200 rounded-3xl">
            <div className="px-5 pt-6 pb-4">
                <Link to="/" className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-violet-600 text-white grid place-items-center font-bold">A</div>
                    <span className="text-2xl font-semibold">Task Z</span>
                </Link>
            </div>

            <div className="px-5">
                <div className="rounded-2xl border border-zinc-200 p-4 shadow-sm bg-white">
                    <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-green-100 grid place-items-center">🟢</div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-zinc-900">Opndoo Studio</p>
                        </div>
                        <span className="text-zinc-400">▾</span>
                    </div>
                </div>
            </div>

            <nav className="mt-8 px-5 space-y-6 text-sm">
                <div>
                    <p className="px-3 mb-2 text-xs font-medium tracking-wide text-zinc-400">MAIN MENU</p>
                    <ul className="space-y-1">
                        <li><NavLink to="/" className={linkClass}><TbLayoutDashboardFilled className="text-xl" /> <span>Dashboard</span></NavLink></li>
                        <li><NavLink to="/tasks" className={linkClass}><GoTasklist className="text-xl" /><span>Tasks</span></NavLink></li>
                        <li><NavLink to="/calendar" className={linkClass}><MdOutlineCalendarMonth className="text-xl" /><span>Calendar</span></NavLink></li>
                        <li><NavLink to="/project" className={linkClass}><AiOutlineFundProjectionScreen className="text-xl" /><span>Project</span></NavLink></li>

                    </ul>
                </div>
                <div>
                    <p className="px-3 mb-2 text-xs font-medium tracking-wide text-zinc-400">GENERAL</p>
                    <ul className="space-y-1">
                        <li><NavLink to="/settings" className={linkClass}><AiOutlineSetting className="text-xl" /><span>Settings</span></NavLink></li>
                        <li><NavLink to="/help" className={linkClass}><LuHandHelping className="text-xl" /><span>Help</span></NavLink></li>
                    </ul>
                </div>
            </nav>

            <div className="mt-auto p-5">
                <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm space-y-3">
                    <button className="w-full rounded-xl bg-violet-600 text-white py-2 text-sm font-medium shadow-sm hover:bg-violet-700 transition-colors flex items-center gap-2 justify-start text-left px-4">
                        <span className="text-lg">+</span>
                        <span>Add Project</span>
                    </button>
                    <button className="w-full rounded-xl  border-zinc-300 text-zinc-700 py-3 text-sm font-medium bg-white hover:bg-zinc-50 transition-colors flex items-center gap-2 justify-start text-left px-4">
                        <GoTasklist className="text-lg" />
                        <span>Add Task</span>
                    </button>
                </div>
            </div>
        </aside>
    )
}
export default Sidebar