import { useState, useEffect } from 'react'
import { apiService } from '../services/api'
import './Home.css'

interface Message {
    message: string
}

function Home() {
    const [data, setData] = useState<Message | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await apiService.get<Message>('/')
                setData(response)
                setLoading(false)
            } catch (err) {
                setError('Failed to fetch data from backend')
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    return (
        <div className="home">
            <h1>It Works On My Machine™</h1>
            <div className="content">
                {loading && <p>Loading...</p>}
                {error && <p className="error">{error}</p>}
                {data && (
                    <div className="message">
                        <p>{data.message}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home
