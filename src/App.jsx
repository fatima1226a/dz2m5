import UserCard from "./components/UserCard"
import WrapperUserCard from "./components/WrapperUserCard"

function App() {
  return (
    <div>
      <WrapperUserCard>
        <UserCard 
          name={"NAME"}
          age={30}
          city={"Bishkek"}
          active={true}
          img="https://img.freepik.com/free-vector/user-blue-gradient_78370-4692.jpg?semt=ais_rp_progressive&w=740&q=80"
      />
      </WrapperUserCard>
      
    </div>
  )
}

export default App


