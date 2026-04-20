// import { useState } from 'react'
import './App.css'
import { Welcome, Test} from './Components/Welcome';
import { UserCard } from './Components/UserCard';
import { Card } from './Components/Card';
import { Greeting } from './Components/Greeting';

function App() {

return (
  <div className='wrapper'>
    <Greeting isLoggedIn={true}/>
    <Card>
      <Welcome name='Brad'/>
    </Card>

    <Card>
      <Test component='component'/>
      <UserCard name='Brad' role='admin' verified={true}/>
      <UserCard name='newUser' role='user' verified={false}/>
      <UserCard name='Corbin' role='user' verified={false} />
    </Card>

  </div>
);
}

export default App
