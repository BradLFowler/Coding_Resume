type UserCardProps = {
    name: string;
    role: 'admin' | 'user';
    verified: boolean;   
}

export const UserCard = ({name, role, verified}: UserCardProps) => {
    
    const greetUser = (userName: string) => {
        alert(`Hello, ${userName}`)
    }

    return (
        <div>
            <h2>{name}</h2>
            <p>{role}</p>
            {verified && <span>Is Verified</span>}
            <button onClick={() =>{
                greetUser(name)
            }}>User info</button>
        </div>
    )
}