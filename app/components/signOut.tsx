
import { auth,signOut } from "../auth"
 
export default function Sign_Out() {
  return (
    <form
      action={async () => {
        "use server"
        await signOut()
      }}
    >
      <button className="btn bg-orange-500 text-white" type="submit">LogOut</button>
    </form>
  )
} 