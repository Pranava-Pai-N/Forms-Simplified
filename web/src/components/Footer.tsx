import React from 'react'

function Footer({ children }: { children?: React.ReactNode }) {
    return (
        <footer className="relative z-10 border-t border-slate-900 bg-slate-950/60 py-12 text-center text-xs tracking-wider text-slate-500 uppercase font-mono">
            <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>&copy;{new Date().getFullYear()} All rights reserved.</div>
                <div className="flex items-center gap-1.5 text-slate-400">
                    Built with
                    <a
                        target="_blank"
                        href={'https://tanstack.com/query/latest/docs/framework/react/overview'}
                        className="text-indigo-400 hover:text-indigo-300 transition cursor-default"
                        rel="noopener"
                    >
                        TanStack Router
                    </a>
                    &amp;
                    <a
                        target="_blank"
                        href={'https://hono.dev/docs'}
                        className="text-violet-400 hover:text-violet-300 transition cursor-default"
                        rel="noopener"
                    >
                        Hono
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer