import React from 'react'
import { MdAdd } from 'react-icons/md'

function TeamCollaboration() {
    const teamMembers = [
        { 
            id: '1', 
            name: 'Steve Wuckert', 
            email: 'Steve63@gmail.com', 
            status: 'Complete', 
            avatar: 'https://ui-avatars.com/api/?name=Steve+Wuckert&background=a78bfa&color=fff&size=128' 
        },
        { 
            id: '2', 
            name: 'Carlton Littel', 
            email: '@Carlton.Littel', 
            status: 'In progress', 
            avatar: 'https://ui-avatars.com/api/?name=Carlton+Littel&background=f59e0b&color=fff&size=128' 
        },
        { 
            id: '3', 
            name: 'Ricky Auer', 
            email: 'Ricky32@yahoo.com', 
            status: 'Pending', 
            avatar: 'https://ui-avatars.com/api/?name=Ricky+Auer&background=ef4444&color=fff&size=128' 
        },
        { 
            id: '4', 
            name: 'Terrence Marvin', 
            email: 'Terrence56@gmail.com', 
            status: 'Complete', 
            avatar: 'https://ui-avatars.com/api/?name=Terrence+Marvin&background=a78bfa&color=fff&size=128' 
        },
        { 
            id: '5', 
            name: 'Kenneth Donnelly', 
            email: 'Kenneth.Donnelly52@yahoo.com', 
            status: 'In progress', 
            avatar: 'https://ui-avatars.com/api/?name=Kenneth+Donnelly&background=f59e0b&color=fff&size=128' 
        },
    ]

    const getStatusClasses = (status) => {
        switch (status) {
            case 'Complete':
                return 'bg-emerald-100 text-emerald-700'
            case 'In progress':
                return 'bg-amber-100 text-amber-700'
            case 'Pending':
                return 'bg-red-100 text-red-700'
            default:
                return 'bg-zinc-100 text-zinc-700'
        }
    }

    return (
        <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm h-full">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-900">Team Collaboration</h3>
                <button className="p-1 rounded-full hover:bg-zinc-100 transition-colors">
                    <MdAdd className="text-zinc-400 text-sm" />
                </button>
            </div>
            <div className="space-y-2.5">
                {teamMembers.map(member => (
                    <div key={member.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <img 
                                src={member.avatar} 
                                alt={member.name} 
                                className="w-8 h-8 rounded-full object-cover" 
                            />
                            <div>
                                <p className="font-medium text-zinc-900 text-xs">{member.name}</p>
                                <p className="text-[10px] text-zinc-500">{member.email}</p>
                            </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${getStatusClasses(member.status)}`}>
                            {member.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TeamCollaboration


