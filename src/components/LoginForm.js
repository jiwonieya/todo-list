import { useState } from "react";

const LoginForm = ({ onLogin }) => {
    const [user, setuser] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = user.trim();
        if (trimmed) {
            onLogin(user);
            setuser('');
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>이름을 입력해 주세요</h2>
            <input className="nameinput" type="text" value={user} onChange={(e) => { setuser(e.target.value) }} placeholder="이름" />
            <button className="enterbtn" type="submit">입장하기</button>
        </form>
    );
};

export default LoginForm;