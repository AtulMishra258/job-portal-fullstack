import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OAuthSuccess() {
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const token = params.get('token');
        const username = params.get('username');
        const role = params.get('role');

        if (token) {

            localStorage.setItem('token', token);

            localStorage.setItem(
                'user',
                JSON.stringify({
                    username,
                    userRole: role
                })
            );

            navigate('/dashboard');
        } else {
            navigate('/login');
        }

    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <p>Signing you in...</p>
        </div>
    );
}