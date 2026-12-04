import { NavLink } from 'react-router-dom'
import {
    Show,
    SignInButton,
    UserButton
} from '@clerk/react'

export function Navbar() {
    return (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <NavLink to="/employees">Employees</NavLink>
            <span>|</span>
            <NavLink to="/organization">Organization</NavLink>
            <span>|</span>

            <Show when="signed-out">
                <SignInButton mode="modal">
                    <button type="button">Log In</button>
                </SignInButton>
            </Show>

            <Show when="signed-in">
                <UserButton />
            </Show>
        </nav>
    )
}