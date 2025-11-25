import React from 'react'
import { PieChart } from '@mui/x-charts/PieChart'
import { HiDotsVertical } from 'react-icons/hi'

function ProjectProgress() {

    const data = [
        { id: 0, value: 50, label: 'Complete' },
        { id: 1, value: 50, label: 'Incomplete' },
    ]

    const colors = ['#6366f1', '#e5e7eb']


    return (
        <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm h-full flex flex-col">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-900">Project Progress</h3>
                <button className="p-1 rounded-full hover:bg-zinc-100 transition-colors">
                    <HiDotsVertical className="text-zinc-400 text-sm" />
                </button>
            </div>
            <div className="relative flex justify-center items-center flex-1" style={{ minHeight: '180px' }}>
                <PieChart
                    series={[
                        {
                            data,
                            innerRadius: 50,
                            outerRadius: 70,
                            paddingAngle: 0,
                            cornerRadius: 0,
                            cx: 90,
                            cy: 90,
                        },
                    ]}
                    width={180}
                    height={180}
                    colors={colors}
                    sx={{
                        '& .MuiChartsLegend-root': {
                            display: 'none',
                        },
                    }}
                />
                {/* Center text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ width: '180px', height: '180px', margin: '0 auto' }}>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-zinc-900">50%</p>
                        <p className="text-xs text-zinc-500 mt-0.5">Progress</p>
                    </div>
                </div>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-3">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#6366f1' }}></div>
                    <span className="text-[10px] text-zinc-600">Complete</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#a78bfa' }}></div>
                    <span className="text-[10px] text-zinc-600">Project Progress</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <span className="text-[10px] text-zinc-600">Incomplete</span>
                </div>
            </div>
        </div>
    )
}

export default ProjectProgress

