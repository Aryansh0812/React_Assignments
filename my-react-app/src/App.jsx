import UserCard from "./UserCard";
import WelcomeMessage from "./WelcomeMessage";


function App(){
  return ( 
  <>
  {/* <h1>User Information</h1>
      <UserCard name="Aryansh Sabharwal" age={21} email="aryansh@gmail.com" />
      <UserCard name="Harsh Dayani" email="harsh@gmail.com" />
      <UserCard name="Tarun singh" age={40} email="tarun@gmail.com" /> */}
      <h1>Welcome Message</h1>
      <WelcomeMessage username="Aryansh" message="Hi"/>
      <WelcomeMessage username="Harsh" message="Hey"/>
      <WelcomeMessage username="Tarun"/>
  </>
  );
}

export default App;