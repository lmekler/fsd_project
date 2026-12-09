import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

export function Header()
{
    return (
        <header className="border-b border-border bg-surface">
            
            <Show when="signed-out">
                <SignInButton mode="modal">
                    <button>Sign In</button>
                </SignInButton>
                <SignUpButton mode="modal">
                    <button>Sign In</button>
                </SignUpButton>
            </Show>
            <Show when="signed-in">
                <UserButton/>
            </Show>

            <div className="mx-auto w-full max-w-7x1 px-4 py-6 sm:px-6 lg:px-8">
                <h1 className="font-heading text-6x1 font-bold text-primary sm:text-4x1">
                    Community Events Management Platform
                </h1>
            </div>
        </header>
    )
}