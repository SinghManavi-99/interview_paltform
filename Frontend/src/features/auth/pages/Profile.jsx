import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getUserStats } from '../services/auth.api'
import '../profile.scss'

const Profile = () => {

    const { user } = useAuth()
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getUserStats()
                setStats(data.stats)
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }
        fetchStats()
    }, [])

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Loading profile...</h1>
            </main>
        )
    }

    return (
        <div className="profile-page">

            {/* Profile Header */}
            <div className="profile-header">
                <div className="profile-header__avatar">
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div className="profile-header__info">
                    <h1>{user?.username}</h1>
                    <p>{user?.email}</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-card__icon stat-card__icon--reports">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                    </div>
                    <div className="stat-card__data">
                        <span className="stat-card__value">{stats?.totalReports || 0}</span>
                        <span className="stat-card__label">Total Reports</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card__icon stat-card__icon--score">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                    </div>
                    <div className="stat-card__data">
                        <span className="stat-card__value">{stats?.averageMatchScore || 0}%</span>
                        <span className="stat-card__label">Avg Match Score</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card__icon stat-card__icon--gaps">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                    </div>
                    <div className="stat-card__data">
                        <span className="stat-card__value">{stats?.topSkillGaps?.length || 0}</span>
                        <span className="stat-card__label">Skill Gaps</span>
                    </div>
                </div>
            </div>

            {/* Skill Gaps Section */}
            {stats?.topSkillGaps?.length > 0 && (
                <div className="profile-section">
                    <h2>Most Common Skill Gaps</h2>
                    <p className="profile-section__subtitle">Skills frequently missing across your reports</p>
                    <div className="skill-gaps-grid">
                        {stats.topSkillGaps.map((gap, i) => (
                            <div key={i} className={`skill-gap-card skill-gap-card--${gap.severity}`}>
                                <span className="skill-gap-card__skill">{gap.skill}</span>
                                <div className="skill-gap-card__meta">
                                    <span className={`severity-badge severity-badge--${gap.severity}`}>{gap.severity}</span>
                                    <span className="skill-gap-card__count">{gap.count} report{gap.count > 1 ? 's' : ''}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent Reports */}
            {stats?.recentReports?.length > 0 && (
                <div className="profile-section">
                    <h2>Recent Activity</h2>
                    <div className="recent-activity">
                        {stats.recentReports.map((report) => (
                            <div key={report.id} className="activity-item">
                                <div className="activity-item__dot"></div>
                                <div className="activity-item__content">
                                    <h4>{report.title || 'Untitled Position'}</h4>
                                    <p>
                                        {new Date(report.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        {' · '}<strong>{report.matchScore}% match</strong>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    )
}

export default Profile
