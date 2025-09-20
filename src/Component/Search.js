import React from "react";
import './search.css'

function Search() {

    const [username, setUsername] = React.useState('');
    const [user, setUser] = React.useState([]);
    let output = [];

    async function fetchData() {
        const response = await fetch('https://dummyjson.com/users');
        const json = await response.json();
        if (response.ok) {
            setUser(json.users.map((v) => v.firstName));
        }
    }

    React.useEffect(() => {
        fetchData();
    }, []);

    if (user.length > 0) {
        output = user.filter((value) => (
            (value.toLowerCase().startsWith(username.toLowerCase()))
        ))
    }

    return (
        <main>
            <input type="text" id='name' value={username} onChange={(e) => setUsername(e.target.value)} />
            <p>Search Suggestions : </p>
            {
                (username !== '') &&
                (output.map((v, i) =>
                    <p key={i}>{v}</p>
                ))
            }
        </main>
    )
}

export default Search;