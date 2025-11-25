import React, { useEffect, useState } from 'react'
import ProjectAnalytics from '../components/ProjectAnalytics'
import Project from '../components/Project'
import ProjectProgress from '../components/ProjectProgress'
import TeamCollaboration from '../components/TeamCollaboration'

const API_URL = 'http://localhost:3000'
const PROJECTS_URL = `${API_URL}/projects`

export default function Dashboard() {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        fetch(PROJECTS_URL)
            .then(response => response.json())
            .then(data => {
                console.log('Fetched projects:', data)
                setProjects(Array.isArray(data) ? data : [])
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching projects:', error)
                setError('Failed to load projects')
                setLoading(false)
            })
    }, [])

    return (
        <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div className="grid grid-cols-2 gap-3">
                    <Project projects={projects} loading={loading} error={error} showCardsOnly showCards={['total']} />
                    <Project projects={projects} loading={loading} error={error} showCardsOnly showCards={['completed']} />
                    <Project projects={projects} loading={loading} error={error} showCardsOnly showCards={['running']} />
                    <Project projects={projects} loading={loading} error={error} showCardsOnly showCards={['pending']} />
                </div>
                
                <div>
                    <ProjectAnalytics projects={projects} />
                </div>
                
                <div>
                    <TeamCollaboration />
                </div>
                
                <div>
                    <ProjectProgress />
                </div>
            </div>
        </div>
    )
}
