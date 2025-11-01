function Greeting(props) {
    console.log(props); // logs {name: "...", message: "..."}
    return (
        <div className="greeting">
            <h1>Welcome, {props.name}!</h1>
            <p>{props.message}</p>
        </div>
    );
}

export default Greeting;
