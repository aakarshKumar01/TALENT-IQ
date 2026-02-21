import './App.css'
import { SignedIn, SignInButton, SignOutButton , SignedOut, UserButton } from '@clerk/clerk-react'

function App() {

  return (
    <>
      <h1>Welcome to Talent IQ</h1>

      <SignedOut>
        <SignInButton mode='modal'/>
      </SignedOut>

      <SignedIn>
        <SignOutButton />
      </SignedIn>


      <UserButton />



      
    </>
  )
}

export default App
