import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
                <p className="text-gray-500 text-center mb-4">Choose your role to continue</p>

                <div className="space-y-4">
                    <button onClick={() => handleLogin('learner')} className="block w-full p-4 border rounded-lg hover:border-primary hover:bg-indigo-50 transition text-center font-medium text-gray-700">
                        I am a Learner
                    </button>
                    <button onClick={() => handleLogin('mentor')} className="block w-full p-4 border rounded-lg hover:border-primary hover:bg-indigo-50 transition text-center font-medium text-gray-700">
                        I am a Mentor
                    </button>
                    <button onClick={() => handleLogin('employer')} className="block w-full p-4 border rounded-lg hover:border-primary hover:bg-indigo-50 transition text-center font-medium text-gray-700">
                        I am an Employer
                    </button>
                </div>
                <div className="mt-6 text-center">
                    <Link to="/" className="text-sm text-gray-500 hover:text-primary">Back to Home</Link>
                </div>
            </div>
        </div>
    );
}
