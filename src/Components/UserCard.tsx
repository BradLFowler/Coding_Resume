import { useEffect, useState } from "react"

type UserCardProps = {
    name: string;
    role: 'admin' | 'user';
    verified: boolean;   
}

export const UserCard = ({name, role, verified}: UserCardProps) => {
    
    const [userName, setName] = useState('')

    useEffect(() => {
    console.log(`This is the ${userName}`)
    }, [userName])

    const greetUser = (greetingForUser: string) => {
        alert(`Hello, ${greetingForUser}`)
    }


    return (
        <div>
            <h2>{name}</h2>
            <p>{role}</p>
            {verified && <span>Is Verified</span>}
            <button onClick={() =>{
                greetUser(name)
            }}>User info</button>
            <input
                type="text"
                value={userName}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
            />
        </div>
    )
}