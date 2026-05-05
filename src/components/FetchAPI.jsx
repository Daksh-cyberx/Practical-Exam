import React, { useState, useEffect } from 'react'

const FetchAPI = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then(data => setUsers(data))
            .catch(error=> console.error("Error fetching data:", error))
    }, []);
    return (
        <>
            <h3>API User List</h3>
            <ul>
                {users.map(user => ( 
                    <li>
                        Username: {user.username} <br />
                        Email: {user.email} <br />
                    </li>
                ))}
            </ul>
        </>
    )
}

export default FetchAPI