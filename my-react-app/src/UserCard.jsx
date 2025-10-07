

function UserCard({name,age,email}){

    const cardStyle={
    border: "2px solid #007bff",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px",
    width: "220px",
    backgroundColor: age > 30 ? "lightgreen" : "lightblue",
    color: "black",
    }

    return <div style ={cardStyle}>
        <h2>{name}</h2>
        <p>Age: {age}</p>
        <p>Email: {email}</p>
        </div>;
}
UserCard.defaultProps = {
  age: "N/A",
};

export default UserCard;