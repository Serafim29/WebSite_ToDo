import React, { useState, useRef, useEffect, useMemo } from 'react'
import { BarChart } from '@mui/x-charts/BarChart'
import { HiDotsVertical } from 'react-icons/hi'

function ProjectAnalytics({ projects = [] }) {
    const [showMenu, setShowMenu] = useState(false)
    const menuRef = useRef(null)

    const dataset = useMemo(() => {
        return [
            { month: 'Jan', projects: 25 },
            { month: 'Feb', projects: 35 }, 
            { month: 'Mar', projects: 20 },
            { month: 'Apr', projects: 26 },
            { month: 'May', projects: 22 },
            { month: 'Jun', projects: 15 },
            { month: 'Jul', projects: 32 },
            { month: 'Aug', projects: 18 },
            { month: 'Sep', projects: 23 },
            { month: 'Oct', projects: 27 },
            { month: 'Nov', projects: 16 },
            { month: 'Dec', projects: 24 }
        ]
    }, [projects])

    const topMonth = useMemo(() => {
        const maxValue = Math.max(...dataset.map(d => d.projects))
        return dataset.find(d => d.projects === maxValue)?.month || 'Feb'
    }, [dataset])

    const valueFormatter = (value) => `${value} projects`

    const chartSetting = {
        yAxis: [
            {
                label: 'Projects',
            },
        ],
        series: [{ dataKey: 'projects', label: 'Projects', valueFormatter }],
        height: 200,
        margin: { left: 40, right: 20, top: 40, bottom: 40 },
    }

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

    return (
        <div className="bg-white rounded-xl border border-zinc-200 p-4 shadow-sm h-full flex flex-col">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-900">Project Analytics</h3>
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="p-1 rounded-full hover:bg-zinc-100 transition-colors"
                    >
                        <HiDotsVertical className="text-zinc-400 text-sm" />
                    </button>
                    {showMenu && (
                        <div className="absolute right-0 top-8 w-40 bg-white rounded-lg shadow-lg border border-zinc-200 py-1 z-10">
                            <button className="w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50">
                                View Details
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="w-full flex-1 relative" style={{ minHeight: '200px' }}>
                <BarChart
                    dataset={dataset}
                    xAxis={[{ 
                        dataKey: 'month',
                        scaleType: 'band',
                        tickPlacement: 'middle',
                        tickLabelPlacement: 'middle',
                    }]}
                    {...chartSetting}
                    sx={{
                        '& .MuiChartsAxis-root': {
                            stroke: '#71717a',
                            fontSize: '10px',
                        },
                        '& .MuiChartsBar-root': {
                            fill: '#a78bfa',
                        },
                        '& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel': {
                            fontSize: '10px',
                            fill: '#71717a',
                        },
                        '& .MuiChartsAxis-left .MuiChartsAxis-tickLabel': {
                            fontSize: '10px',
                            fill: '#71717a',
                        },
                    }}
                />
                {(() => {
                    const topMonthIndex = dataset.findIndex(d => d.month === topMonth)

                    const barCenterRatio = (topMonthIndex + 0.5) / dataset.length
                    const percentage = (barCenterRatio * 100).toFixed(2)
                    const marginOffset = (barCenterRatio * 60).toFixed(2)
                    const leftPosition = `calc(40px + ${percentage}% - ${marginOffset}px)`
                    
                    return (
                        <div 
                            className="absolute flex flex-col items-center pointer-events-none z-10"
                            style={{
                                left: leftPosition,
                                top: '32px',
                            }}
                        >
                            <div className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-medium mb-0.5 whitespace-nowrap">
                                Top
                            </div>
                            <div className="w-1 h-1 rounded-full bg-violet-700"></div>
                        </div>
                    )
                })()}
            </div>
        </div>
    )
}

export default ProjectAnalytics

