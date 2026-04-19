// import { useState } from 'react'
import './App.css'
import { Welcome, Test} from './Welcome';
import { UserCard } from './UserCard';
import { Card } from './Card';

function App() {

return (
  <div className='wrapper'>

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
