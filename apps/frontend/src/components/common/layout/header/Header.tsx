import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

export function Header()
{
    return (
        <header className="border-b border-border bg-surface">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
                <h1 className="font-heading text-6x1 font-bold text-primary sm:text-4x1">
                    Community Events Management Platform
                </h1>

                <div className="flex shrink-0 items-center gap-3">
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <button className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200 hover:text-primary">
                                Sign In
                            </button>
                        </SignInButton>

                        <SignUpButton mode="modal">
                            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-95">
                                Sign Up
                            </button>
                        </SignUpButton>
                    </Show>

                    <Show when="signed-in">
                        <UserButton />
                    </Show>
                </div>
            </div>
        </header>
    )
}